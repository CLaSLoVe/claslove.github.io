(() => {
  'use strict';
  const root = document.getElementById('music-player');
  const data = document.getElementById('music-library');
  if (!root || !data) return;
  const library = JSON.parse(data.textContent);
  const $ = selector => root.querySelector(selector);
  const panel = $('.mp-panel');
  const surface = $('.mp-shell');
  const audio = $('.mp-audio');
  const cover = $('.mp-cover');
  const seek = $('.mp-seek');
  const status = $('.mp-status');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const effects = window.createMusicPlayerEffects?.({ root, panel, audio, reduce }) ||
    { setTrack() {}, refresh() {}, stop() {} };
  const albums = new Map();
  const pretty = name => name.replace(/^\d+[\s._-]+/, '').replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const imageURL = path => library.base + path.replace(/^\//, '');
  const fallbackCover = imageURL('images/city.jpg');
  // Explicit playlists take precedence over files in the same album folder.
  library.albums.forEach(meta => {
    if (!meta.tracks || !meta.tracks.length) return;
    albums.set(meta.folder, {
      folder: meta.folder, title: meta.label,
      cover: meta.cover ? imageURL(meta.cover) : fallbackCover,
      tracks: meta.tracks.map(track => ({ title: track.title, url: track.url,
        energy: track.energy ? imageURL(track.energy) : null }))
    });
  });
  const configuredAlbums = new Set(albums.keys());
  library.files.forEach(file => {
    if (!/\.(mp3|m4a|ogg|wav|flac)$/i.test(file.path)) return;
    const parts = file.path.split('/');
    const folder = parts.length > 3 ? parts[2] : 'singles';
    if (configuredAlbums.has(folder)) return;
    if (!albums.has(folder)) {
      const meta = library.albums.find(album => album.folder === folder);
      const customCover = library.files.find(item => item.path.toLowerCase().match(/\/cover\.(jpg|png|webp)$/) && item.path.split('/')[2] === folder);
      albums.set(folder, {
        folder, title: meta ? meta.label : pretty(folder),
        cover: customCover ? customCover.url : meta ? imageURL(meta.cover) : fallbackCover,
        tracks: []
      });
    }
    const filename = parts[parts.length - 1].replace(/\.[^.]+$/, '');
    albums.get(folder).tracks.push({ title: pretty(filename), url: file.url });
  });
  // Additional folders become release cards without a hand-maintained playlist.
  const releases = document.querySelector('.solo-list');
  albums.forEach(album => {
    let button = Array.from(document.querySelectorAll('[data-music-album]')).find(el => el.dataset.musicAlbum === album.folder);
    if (!button && releases) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'solo-release';
      button.dataset.musicAlbum = album.folder;
      button.setAttribute('aria-controls', 'music-player');
      button.setAttribute('aria-expanded', 'false');
      const art = document.createElement('span');
      art.className = 'release-art';
      const img = document.createElement('img');
      img.src = album.cover;
      img.alt = album.title + ' album cover';
      img.loading = 'lazy';
      art.append(img);
      const title = document.createElement('span');
      title.className = 'release-title';
      title.textContent = album.title;
      const surface = document.createElement('span');
      surface.className = 'release-surface';
      surface.append(art, title);
      button.append(surface);
      const item = document.createElement('div');
      item.className = 'solo-release-item';
      item.append(button);
      releases.append(item);
    }
    if (button) {
      button.setAttribute('aria-label', 'Play ' + album.title);
      button.querySelector('img').src = album.cover;
      button.addEventListener('click', () => openAlbum(album, button));
    }
  });
  document.querySelectorAll('[data-music-album]').forEach(button => {
    if (!albums.has(button.dataset.musicAlbum)) {
      button.disabled = true;
      button.title = 'Audio coming soon';
    }
  });

  let album = null;
  let index = 0;
  let mode = 'closed';
  let origin = null;
  let playGeneration = 0;
  let motions = [];
  let transitionSerial = 0;
  let titleMotion = null;
  let inertState = [];
  let oldOverflow = '';
  audio.volume = 0.8;

  function time(seconds) {
    if (!Number.isFinite(seconds)) return '—:——';
    return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
  }
  function animate(node, keyframes, options) {
    if (reduce.matches) return;
    const animation = node.animate(keyframes, options);
    motions.push(animation);
    animation.onfinish = () => { motions = motions.filter(item => item !== animation); };
    return animation;
  }
  function clearMotion() {
    transitionSerial++;
    root.classList.remove('is-closing');
    if (mode === 'closed') { root.hidden = true; root.dataset.mode = 'closed'; }
    motions.forEach(animation => animation.cancel());
    motions = [];
  }
  function lock(on) {
    if (on) {
      oldOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      inertState = Array.from(document.querySelectorAll('#home-view, #paper-view')).map(el => [el, el.inert]);
      inertState.forEach(([el]) => { el.inert = true; });
    } else {
      document.documentElement.style.overflow = oldOverflow;
      inertState.forEach(([el, wasInert]) => { el.inert = wasInert; });
      inertState = [];
    }
  }
  function transition(nextMode, fromImage) {
    if (nextMode === mode) return;
    // Read the live transformed bounds so reversing an animation never snaps back.
    const fromRect = mode === 'closed' ? null : surface.getBoundingClientRect();
    const fromOpacity = mode === 'closed' ? 0 : Number(getComputedStyle(surface).opacity);
    const sourceRect = fromImage ? fromImage.getBoundingClientRect() : null;
    clearMotion();
    const previous = mode;
    mode = nextMode;
    root.hidden = false;
    root.dataset.mode = mode;
    document.body.classList.toggle('mp-docked', mode === 'mini');
    if (previous === 'expanded' && mode !== 'expanded') lock(false);
    if (mode === 'expanded' && previous !== 'expanded') lock(true);
    panel.setAttribute('aria-modal', String(mode === 'expanded'));
    $('.mp-dismiss').setAttribute('aria-label', mode === 'mini' ? 'Close player' : 'Minimize player');
    $('.mp-dismiss').title = mode === 'mini' ? 'Close · stop listening' : 'Minimize · keep listening';
    $('.mp-art').tabIndex = mode === 'mini' ? 0 : -1;
    $('.mp-art').setAttribute('aria-label', mode === 'mini' ? 'Expand music player' : 'Album artwork');
    $('.mp-meta').tabIndex = mode === 'mini' ? 0 : -1;
    if (mode === 'mini') {
      $('.mp-meta').setAttribute('role', 'button');
      $('.mp-meta').setAttribute('aria-label', 'Expand music player');
    } else {
      $('.mp-meta').removeAttribute('role');
      $('.mp-meta').removeAttribute('aria-label');
    }
    document.querySelectorAll('[data-music-album]').forEach(button => button.setAttribute('aria-expanded', String(mode === 'expanded' && album && button.dataset.musicAlbum === album.folder)));
    const toRect = surface.getBoundingClientRect();
    if (!reduce.matches) {
      // One composited surface: artwork, paper and controls share the same clock.
      // Only transform/opacity animate; no per-frame layout or detached cover.
      const start = fromRect || sourceRect;
      const scaleX = start ? start.width / toRect.width : .94;
      const scaleY = fromRect ? fromRect.height / toRect.height : scaleX;
      const x = start ? start.left - toRect.left : toRect.width * .03;
      const y = start ? start.top - toRect.top : 16;
      animate(surface, [
        { transformOrigin: 'top left', transform: `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`, opacity: fromOpacity },
        { transformOrigin: 'top left', transform: 'none', opacity: 1 }
      ], { duration: 420, easing: 'cubic-bezier(.22,.8,.25,1)' });
      if (mode === 'expanded') {
        animate($('.mp-scrim'), [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
      }
    }
    (mode === 'expanded' ? $('.mp-dismiss') : $('.mp-art')).focus({ preventScroll: true });
    effects.refresh();
  }
  function openAlbum(nextAlbum, button) {
    origin = button;
    const changed = album !== nextAlbum || mode === 'closed';
    album = nextAlbum;
    if (changed) {
      index = 0;
      cover.src = album.cover;
      cover.alt = album.title + ' album cover';
      $('.mp-album-name').textContent = album.title;
      renderQueue();
    }
    transition('expanded', button.querySelector('img'));
    if (changed) select(0, false); else play();
  }
  function renderQueue() {
    $('.mp-queue').replaceChildren();
    album.tracks.forEach((track, trackIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'mp-track';
      button.innerHTML = '<span class="mp-track-number"></span><span class="mp-track-title"></span><span class="mp-track-mark" aria-hidden="true"><i></i><i></i><i></i></span>';
      button.querySelector('.mp-track-number').textContent = String(trackIndex + 1).padStart(2, '0');
      button.querySelector('.mp-track-title').textContent = track.title;
      button.setAttribute('aria-label', 'Play ' + track.title);
      button.addEventListener('click', () => select(trackIndex));
      $('.mp-queue').append(button);
    });
  }
  function select(nextIndex, animateTitle = true) {
    const direction = nextIndex >= index ? 1 : -1;
    index = nextIndex;
    playGeneration++;
    status.textContent = '';
    effects.setTrack(album.tracks[index]);
    audio.src = album.tracks[index].url;
    $('.mp-title').textContent = album.tracks[index].title;
    $('.mp-queue').querySelectorAll('button').forEach((button, trackIndex) => button.setAttribute('aria-current', String(trackIndex === index)));
    panel.setAttribute('aria-label', album.tracks[index].title + ' — music player');
    seek.value = 0;
    seek.disabled = true;
    updateTime();
    if (titleMotion) titleMotion.cancel();
    if (animateTitle && !reduce.matches) titleMotion = animate($('.mp-title'), [{ opacity: 0, transform: `translateY(${direction * 10}px)`, filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' });
    if ('mediaSession' in navigator && 'MediaMetadata' in window) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: album.tracks[index].title, artist: 'Dian Jin', album: album.title, artwork: [{ src: new URL(album.cover, location.href).href }] });
    }
    play();
  }
  function play() {
    if (mode === 'closed') return;
    const generation = ++playGeneration;
    status.textContent = '';
    audio.play().catch(error => {
      if (generation !== playGeneration || mode === 'closed' || error.name === 'AbortError') return;
      status.textContent = error.name === 'NotAllowedError' ? 'Press play to start listening.' : 'This track could not play. Try another track.';
    });
  }
  function playing() {
    const active = !audio.paused && !audio.ended;
    root.classList.toggle('is-playing', active);
    const icon = active ? '#mp-pause' : '#mp-play';
    if ($('.mp-play use').getAttribute('href') !== icon) {
      $('.mp-play use').setAttribute('href', icon);
      animate($('.mp-play svg'), [{ transform: 'scale(.55) rotate(-25deg)', opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 350, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    }
    $('.mp-play').setAttribute('aria-label', active ? 'Pause' : 'Play');
    $('.mp-play').title = active ? 'Pause' : 'Play';
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = mode === 'closed' ? 'none' : active ? 'playing' : 'paused';
  }
  function step(direction, automatic = false) {
    if (!album) return;
    if (direction < 0 && audio.currentTime > 3) { audio.currentTime = 0; return; }
    if (automatic && index === album.tracks.length - 1) playing();
    else select((index + direction + album.tracks.length) % album.tracks.length);
  }
  function updateTime() {
    const duration = audio.duration;
    const progress = Number.isFinite(duration) && duration > 0 ? audio.currentTime / duration : 0;
    seek.disabled = !Number.isFinite(duration) || duration <= 0;
    seek.value = Math.round(progress * 1000);
    seek.style.setProperty('--fill', (progress * 100) + '%');
    seek.setAttribute('aria-valuetext', time(audio.currentTime) + ' of ' + time(duration));
    root.style.setProperty('--progress', progress);
    $('.mp-elapsed').textContent = time(audio.currentTime);
    $('.mp-duration').textContent = time(duration);
  }
  function close() {
    const wasExpanded = mode === 'expanded';
    clearMotion();
    if (wasExpanded) lock(false);
    mode = 'closed';
    effects.stop();
    playGeneration++;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    document.body.classList.remove('mp-docked');
    root.classList.add('is-closing');
    const closeSerial = transitionSerial;
    const finish = () => {
      if (mode !== 'closed' || closeSerial !== transitionSerial) return;
      root.hidden = true;
      root.dataset.mode = 'closed';
      root.classList.remove('is-closing');
    };
    const closing = animate(surface, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(12px) scale(.94)' }], { duration: 200, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
    if (closing) closing.finished.then(() => { closing.cancel(); finish(); }).catch(() => {}); else finish();
    if ('mediaSession' in navigator) { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; }
    document.querySelectorAll('[data-music-album]').forEach(button => button.setAttribute('aria-expanded', 'false'));
    const returnFocus = document.querySelector('#paper-view:not([hidden]) .paper-heading') || origin;
    returnFocus?.focus({ preventScroll: true });
  }
  $('.mp-dismiss').addEventListener('click', () => mode === 'expanded' ? transition('mini') : close());
  $('.mp-scrim').addEventListener('click', () => transition('mini'));
  $('.mp-art').addEventListener('click', () => { if (mode === 'mini') transition('expanded'); });
  $('.mp-meta').addEventListener('click', () => { if (mode === 'mini') transition('expanded'); });
  $('.mp-meta').addEventListener('keydown', event => {
    if (mode === 'mini' && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); transition('expanded'); }
  });
  $('.mp-play').addEventListener('click', () => audio.paused ? play() : audio.pause());
  $('.mp-prev').addEventListener('click', () => step(-1));
  $('.mp-next').addEventListener('click', () => step(1));
  seek.addEventListener('input', () => { if (Number.isFinite(audio.duration)) { audio.currentTime = Number(seek.value) / 1000 * audio.duration; updateTime(); } });
  seek.addEventListener('pointermove', event => {
    if (seek.disabled) return;
    const rect = seek.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (event.clientX - rect.left - 4) / (rect.width - 8)));
    $('.mp-timeline').style.setProperty('--hover-position', position * 100 + '%');
    $('.mp-seek-hint').textContent = time(position * audio.duration);
    $('.mp-timeline').classList.add('is-hovering');
  });
  ['pointerleave', 'pointercancel', 'blur'].forEach(event => seek.addEventListener(event, () => $('.mp-timeline').classList.remove('is-hovering')));
  ['playing', 'pause', 'ended', 'emptied'].forEach(event => audio.addEventListener(event, playing));
  ['timeupdate', 'loadedmetadata', 'durationchange', 'emptied'].forEach(event => audio.addEventListener(event, updateTime));
  audio.addEventListener('ended', () => step(1, true));
  audio.addEventListener('error', () => { if (mode !== 'closed' && audio.getAttribute('src')) status.textContent = 'This track is unavailable. Try another track.'; });
  reduce.addEventListener('change', clearMotion);
  window.addEventListener('resize', clearMotion);
  document.addEventListener('keydown', event => {
    if (mode !== 'expanded') return;
    if (event.key === 'Escape') { event.preventDefault(); transition('mini'); }
    if (event.key === 'Tab') {
      const controls = Array.from(panel.querySelectorAll('button, input, a[href], [tabindex="0"]')).filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    }
  });
  if ('mediaSession' in navigator) {
    [['play', play], ['pause', () => audio.pause()], ['previoustrack', () => step(-1)], ['nexttrack', () => step(1)], ['stop', close], ['seekto', details => { if (Number.isFinite(audio.duration)) audio.currentTime = Math.min(audio.duration, Math.max(0, details.seekTime)); }]].forEach(([action, handler]) => {
      try { navigator.mediaSession.setActionHandler(action, details => { if (mode !== 'closed') handler(details); }); } catch (_) { /* Some browsers implement only a subset of media actions. */ }
    });
  }
})();
