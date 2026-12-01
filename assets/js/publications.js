(function initPubFilter() {
  const wrap = document.getElementById('pub-filter-wrap');
  const track = wrap && wrap.querySelector('.pub-filter-track');
  const glider = wrap && wrap.querySelector('.pub-filter-glider');
  const groupsRoot = document.getElementById('pub-groups');
  if (!wrap || !track || !glider || !groupsRoot) return;

  const reduceLetters = matchMedia('(prefers-reduced-motion: reduce)');
  const letterMotions = new Set();
  function animateLetters(btn, pressed = false) {
    const letters = Array.from(btn.querySelectorAll('.pub-filter-letter'));
    if (reduceLetters.matches) return;
    if (!pressed && letters.some(letter => letter.getAnimations().some(animation => animation.playState === 'running'))) return;
    letters.forEach((letter, index) => {
      const start = getComputedStyle(letter).transform;
      letter.getAnimations().forEach(animation => {
        animation.cancel();
        letterMotions.delete(animation);
      });
      const spread = pressed ? (index - (letters.length - 1) / 2) * 0.2 : 0;
      const animation = letter.animate([
        { transform: start },
        { transform: 'translate(' + spread + 'px,' + (pressed ? -2.5 : -1.5) + 'px)', offset: 0.4 },
        { transform: 'translateY(0)' }
      ], { duration: pressed ? 420 : 320, delay: index * (pressed ? 12 : 10), fill: 'backwards', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' });
      letterMotions.add(animation);
      animation.onfinish = () => letterMotions.delete(animation);
    });
  }
  reduceLetters.addEventListener('change', () => {
    if (!reduceLetters.matches) return;
    letterMotions.forEach(animation => animation.cancel());
    letterMotions.clear();
  });

  function syncGlider(btn) {
    if (!btn) return;
    track.style.setProperty('--glider-x', btn.offsetLeft + 'px');
    track.style.setProperty('--glider-w', btn.offsetWidth + 'px');
  }

  function closeExpandedPubs() {
    groupsRoot.querySelectorAll('.pub-card.active').forEach(function (card) {
      card.classList.remove('active');
      card.querySelector('.toggle-icon').setAttribute('aria-expanded', 'false');
      var d = card.querySelector('.pub-details');
      if (d) { d.style.maxHeight = null; d.inert = true; }
    });
  }

  const sortControl = document.querySelector('.pub-sort');
  const sortInputs = [...sortControl.querySelectorAll('input')];
  const filterButtons = [...track.querySelectorAll('button')];
  const years = [...groupsRoot.children].map(group => ({
    group, cards: [...group.querySelectorAll('.pub-card')]
  }));
  const levelRank = { high: 0, normal: 1, low: 2 };
  const topicCards = years.flatMap(year => year.cards).sort((a, b) =>
    (levelRank[a.dataset.level] ?? 1) - (levelRank[b.dataset.level] ?? 1) ||
    Number(a.dataset.order) - Number(b.dataset.order)
  );
  const topics = filterButtons.filter(button => button.dataset.pubFilter !== 'all').map(button => {
    const group = document.createElement('div');
    group.className = 'pub-group';
    const heading = document.createElement('h3');
    heading.className = 'pub-category';
    heading.textContent = button.title || button.textContent.trim();
    group.append(heading);
    return { group, cards: topicCards.filter(card => card.dataset.topic === button.dataset.pubFilter) };
  });
  const groups = { topic: topics, year: years };
  const defaultSort = groupsRoot.dataset.pubSort;
  let sort = defaultSort;
  let filter = 'all';

  function renderGroups() {
    const regroup = groupsRoot.dataset.pubSort !== sort;
    for (const { group, cards } of groups[sort]) {
      if (regroup) group.append(...cards);
      for (const card of cards) card.hidden = filter !== 'all' && card.dataset.topic !== filter;
      group.hidden = cards.every(card => card.hidden);
    }
    if (regroup) groupsRoot.replaceChildren(...groups[sort].map(({ group }) => group));
    groupsRoot.dataset.pubSort = sort;
    groupsRoot.dataset.pubFilter = filter;
  }

  // Keep the original cards and their links, observers and expanded abstracts.
  // Animate only the rows near the viewport, including their group headings.
  function visibleRows() {
    return [...groupsRoot.querySelectorAll('.pub-category, .pub-card')].filter(row => {
      const box = row.getBoundingClientRect();
      return box.height && box.bottom > -32 && box.top < innerHeight + 48;
    });
  }
  let revision = 0;
  const listMotions = new Set();
  function play(element, keyframes, options, hold = false) {
    const motion = element.animate(keyframes, options);
    listMotions.add(motion);
    return motion.finished.catch(() => {}).finally(() => {
      if (!hold) listMotions.delete(motion);
    });
  }
  function cancelListMotion() {
    for (const motion of listMotions) motion.cancel();
    listMotions.clear();
  }

  async function updateList(nextSort, nextFilter, instant = false) {
    if (!instant && sort === nextSort && filter === nextFilter) return;
    const version = ++revision;
    sort = nextSort;
    filter = nextFilter;
    sortInputs.forEach(input => { input.checked = input.value === sort; });
    filterButtons.forEach(button => {
      const selected = button.dataset.pubFilter === filter;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected) syncGlider(button);
    });

    const animate = !instant && !reduceLetters.matches && typeof groupsRoot.animate === 'function';
    const outgoing = animate ? visibleRows().map(row => {
      const style = getComputedStyle(row);
      return { row, opacity: style.opacity, transform: style.transform };
    }) : [];
    const previousHeight = groupsRoot.getBoundingClientRect().height;
    cancelListMotion();
    if (outgoing.length) {
      await Promise.all(outgoing.map(({ row, opacity, transform }, index) => play(row, [
        { opacity, transform }, { opacity: 0, transform: 'translateY(-5px)' }
      ], { duration: 125, delay: Math.min(index, 5) * 8, fill: 'both', easing: 'ease-in' }, true)));
      if (version !== revision) return;
      cancelListMotion();
    }
    if (filter !== groupsRoot.dataset.pubFilter) closeExpandedPubs();
    renderGroups();
    if (!animate) return;

    const nextHeight = groupsRoot.getBoundingClientRect().height;
    if (previousHeight !== nextHeight) {
      play(groupsRoot, [
        { height: previousHeight + 'px', overflow: 'clip' },
        { height: nextHeight + 'px', overflow: 'clip' }
      ], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    visibleRows().forEach((row, index) => play(row, [
      { opacity: 0, transform: 'translateY(9px)', filter: 'blur(1.2px)' },
      { opacity: 1, transform: 'none', filter: 'blur(0)' }
    ], { duration: 390, delay: Math.min(index, 7) * 19, fill: 'backwards', easing: 'cubic-bezier(.18,.76,.24,1)' }));
  }
  updateList(defaultSort, 'all', true);
  sortControl.hidden = false;
  sortControl.addEventListener('change', event => {
    document.documentElement.classList.remove('restoring-papers');
    updateList(event.target.value, filter);
  });
  reduceLetters.addEventListener('change', () => {
    if (reduceLetters.matches) updateList(sort, filter, true);
  });

  // A snapshot belongs to this particular homepage history entry.
  const paperLinks = document.querySelectorAll('.pub-title > a, .research-copy h3 a, .research-figure');
  paperLinks.forEach(link => link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const paperVisit = {
      section: link.closest('section').id,
      href: link.href,
      figure: link.matches('.research-figure'),
      filter: groupsRoot.dataset.pubFilter,
      sort: groupsRoot.dataset.pubSort,
      offset: link.getBoundingClientRect().top,
      savedAt: Date.now()
    };
    history.replaceState({ ...history.state, paperVisit }, '');
    history.scrollRestoration = 'manual';
  }));

  function restorePaperList() {
    const visit = history.state?.paperVisit;
    if (!visit) return;
    const expired = Date.now() - visit.savedAt > 2 * 60 * 60 * 1000;
    const root = document.documentElement;
    root.classList.add('restoring-papers');
    const savedFilter = filterButtons.some(button => button.dataset.pubFilter === visit.filter) ? visit.filter : 'all';
    const savedSort = !expired && Object.hasOwn(groups, visit.sort) ? visit.sort : defaultSort;
    updateList(savedSort, expired ? 'all' : savedFilter, true);
    const link = Array.from(paperLinks).find(a => a.href === visit.href &&
      a.closest('section').id === visit.section && a.matches('.research-figure') === visit.figure);
    if (expired || !link) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      link.focus({ preventScroll: true });
      window.scrollBy({ top: link.getBoundingClientRect().top - visit.offset, behavior: 'instant' });
    }
  }

  document.addEventListener('paper-list-return', restorePaperList);
  const traversal = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  if (traversal) restorePaperList();
  window.addEventListener('pageshow', event => {
    if (!event.persisted && !traversal) return;
    restorePaperList();
    // The browser applies native scroll restoration after pageshow.
    requestAnimationFrame(() => { history.scrollRestoration = 'auto'; });
  });

  wrap.querySelectorAll('.pub-filter-btn').forEach(function (btn) {
    btn.tabIndex = btn.classList.contains('is-active') ? 0 : -1;
    const label = btn.textContent.trim();
    btn.setAttribute('aria-label', label);
    btn.replaceChildren(...Array.from(label, character => {
      const letter = document.createElement('span');
      letter.className = 'pub-filter-letter';
      letter.textContent = character;
      letter.setAttribute('aria-hidden', 'true');
      return letter;
    }));
    btn.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') animateLetters(btn);
    });
    btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) animateLetters(btn); });
    btn.addEventListener('click', function () {
      document.documentElement.classList.remove('restoring-papers');
      animateLetters(btn, true);
      updateList(sort, btn.dataset.pubFilter);
    });
    btn.addEventListener('keydown', function (event) {
      const buttons = Array.from(wrap.querySelectorAll('.pub-filter-btn'));
      let next = buttons.indexOf(btn);
      if (event.key === 'ArrowRight') next = (next + 1) % buttons.length;
      else if (event.key === 'ArrowLeft') next = (next - 1 + buttons.length) % buttons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      else return;
      event.preventDefault();
      buttons[next].focus({ preventScroll: true });
      buttons[next].click();
      buttons[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  });

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(function () {
      var active = wrap.querySelector('.pub-filter-btn.is-active');
      if (active) syncGlider(active);
    }).observe(track);
  }
  window.addEventListener('resize', function () {
    var active = wrap.querySelector('.pub-filter-btn.is-active');
    if (active) syncGlider(active);
  });

  syncGlider(track.querySelector('.is-active'));
})();
