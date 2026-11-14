/* Shared light surface for expanded and mini players. Audio playback stays native. */
window.createMusicPlayerEffects = function (elements) {
  'use strict';
  const { root, panel, audio, reduce } = elements;
  const canvas = root.querySelector('.mp-edge');
  const context = canvas && canvas.getContext('2d');
  if (!context || !context.createConicGradient) return { setTrack() {}, refresh() {}, stop() {} };
  const stops = [[0, '#8398db38'], [.10, '#8cb4e17a'], [.22, '#68bcefff'],
    [.30, '#b5c8ffff'], [.40, '#a59ae679'], [.51, '#a59ae626'], [.63, '#c195db75'],
    [.75, '#b98deeff'], [.84, '#e0bcd8e6'], [.94, '#a59ac45c'], [1, '#8398db38']];
  const pad = 20;
  let frame = 0, last = 0, flow = 0, level = 0, envelope = 0;
  let live = false, energy = null, request = null;
  let width = 0, height = 0, ratio = 1;
  const cache = new Map();

  function currentLevel() {
    if (!energy) return .5; // A steady light if a future track has no analysis data.
    // Small decoder/container differences are harmless; changed recordings are not.
    if (Number.isFinite(audio.duration) && Math.abs(audio.duration - energy.duration) > 2) return .5;
    const position = Math.max(0, audio.currentTime / energy.step);
    const index = Math.min(energy.levels.length - 1, Math.floor(position));
    const next = Math.min(energy.levels.length - 1, index + 1);
    return (energy.levels[index] + (energy.levels[next] - energy.levels[index]) * (position % 1)) / 255;
  }

  function clear() {
    context.clearRect(0, 0, width + pad * 2, height + pad * 2);
    canvas.hidden = true;
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    level = 0;
    envelope = 0;
    clear();
  }

  function draw() {
    // The shell composites the light and panel together during size transitions.
    const rect = { width: panel.offsetWidth, height: panel.offsetHeight };
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (width !== rect.width || height !== rect.height || ratio !== dpr) {
      width = rect.width;
      height = rect.height;
      ratio = dpr;
      canvas.width = Math.ceil((width + pad * 2) * ratio);
      canvas.height = Math.ceil((height + pad * 2) * ratio);
      canvas.style.width = width + pad * 2 + 'px';
      canvas.style.height = height + pad * 2 + 'px';
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    canvas.hidden = false;
    context.clearRect(0, 0, width + pad * 2, height + pad * 2);
    const style = getComputedStyle(panel);
    const radius = Math.min(width / 2, height / 2,
      parseFloat(style.borderTopLeftRadius));
    const x = pad + .5, y = pad + .5, w = width - 1, h = height - 1;
    const r = Math.max(0, radius - .5);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + w, y, x + w, y + h, r);
    context.arcTo(x + w, y + h, x, y + h, r);
    context.arcTo(x, y + h, x, y, r);
    context.arcTo(x, y, x + w, y, r);
    context.closePath();
    const gradient = context.createConicGradient(flow, width / 2 + pad, height / 2 + pad);
    stops.forEach(([position, color]) => gradient.addColorStop(position, color));
    context.strokeStyle = gradient;
    const opacity = envelope;
    context.globalAlpha = opacity * (.12 + level * .58);
    context.lineWidth = 3;
    context.shadowColor = '#aaa6df';
    context.shadowBlur = 9;
    context.stroke();
    context.globalAlpha = opacity * (.24 + level * .74);
    context.lineWidth = 1.5;
    context.shadowBlur = 1;
    context.stroke();
    context.globalAlpha = 1;
    context.shadowBlur = 0;
  }

  function tick(now) {
    frame = 0;
    if (root.hidden || root.dataset.mode === 'closed' || document.hidden) { stop(); return; }
    // 30 Hz is enough for this slow light; skip work on other display frames.
    if (last && now - last < 1000 / 30) { frame = requestAnimationFrame(tick); return; }
    const dt = last ? Math.min((now - last) / 1000, .1) : 1 / 30;
    last = now;
    const active = live && !audio.paused && !audio.ended;
    const target = active ? currentLevel() : 0;
    if (reduce.matches) {
      level = .5;
      envelope = Number(active);
    } else {
      level += (target - level) * (1 - Math.exp(-dt / (target > level ? .65 : 1.05)));
      envelope += (Number(active) - envelope) * (1 - Math.exp(-dt / (active ? .8 : 1.1)));
      flow = (flow + dt * (.26 + level * .07) * envelope) % (Math.PI * 2);
    }
    if (!active && envelope < .003) { stop(); return; }
    draw();
    if (!reduce.matches) frame = requestAnimationFrame(tick);
  }

  function refresh() {
    if (!frame && !root.hidden && !document.hidden) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  async function setTrack(track) {
    if (request) request.abort();
    request = null;
    energy = null;
    live = false;
    refresh();
    if (!track.energy) return;
    if (cache.has(track.energy)) { energy = cache.get(track.energy); return; }
    const controller = new AbortController();
    request = controller;
    try {
      const response = await fetch(track.energy, { signal: controller.signal });
      if (!response.ok) return;
      const value = await response.json();
      if (controller !== request || value.version !== 1 || !Number.isFinite(value.step) || value.step <= 0 ||
          !Number.isFinite(value.duration) || value.duration <= 0 || !Array.isArray(value.levels) || !value.levels.length ||
          !value.levels.every(sample => Number.isFinite(sample) && sample >= 0 && sample <= 255)) return;
      cache.set(track.energy, value);
      energy = value;
      refresh();
    } catch (_) { /* Missing analysis must never interrupt music playback. */ }
  }

  audio.addEventListener('playing', () => { live = true; refresh(); });
  ['pause', 'ended', 'emptied', 'waiting', 'seeking', 'error'].forEach(name => {
    audio.addEventListener(name, () => { live = false; refresh(); });
  });
  audio.addEventListener('seeked', () => { live = !audio.paused && audio.readyState >= 3; refresh(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else refresh(); });
  reduce.addEventListener('change', refresh);
  window.addEventListener('resize', refresh);
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(panel);
  window.addEventListener('pagehide', () => { if (request) request.abort(); stop(); });
  return { setTrack, refresh, stop };
};
