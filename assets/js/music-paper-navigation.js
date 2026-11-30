// Keep the live audio element mounted while reading papers in the same tab.
// Each paper URL also serves its complete standalone HTML for direct visits.
(() => {
  const player = document.getElementById('music-player');
  const home = document.getElementById('home-view');
  const reader = document.getElementById('paper-view');
  const homeStyle = document.getElementById('home-style');
  const paperStyle = document.getElementById('reader-style');
  const homeTitle = document.title;
  const papers = new Map();
  let pending;

  function display(url) {
    const paper = papers.get(url);
    home.hidden = !!paper;
    reader.hidden = !paper;
    homeStyle.media = paper ? 'not all' : 'all';
    paperStyle.media = paper ? 'all' : 'not all';
    document.head.querySelectorAll('[data-reader-meta]').forEach(tag => tag.remove());
    reader.replaceChildren();
    document.title = paper?.title || homeTitle;
    if (paper) {
      reader.append(paper.querySelector('.sheet').cloneNode(true));
      for (const tag of paper.head.querySelectorAll('link[rel="canonical"], meta[name^="citation_"]')) {
        const copy = tag.cloneNode(true);
        copy.dataset.readerMeta = '';
        document.head.append(copy);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      const title = reader.querySelector('h1');
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
    } else if (history.state?.paperVisit) {
      document.dispatchEvent(new Event('paper-list-return'));
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  async function openPaper(url) {
    pending?.abort();
    const request = new AbortController();
    pending = request;
    try {
      if (!papers.has(url)) {
        const response = await fetch(url, { signal: request.signal });
        if (!response.ok) throw Error('Paper unavailable');
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!page.querySelector('.sheet h1')) throw Error('Missing paper');
        papers.set(url, page);
      }
      if (request.signal.aborted) return;
      history.pushState({ musicPaper: url }, '', url);
      display(url);
    } catch {
      if (!request.signal.aborted) location.assign(url);
    }
  }

  document.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a');
    if (!link || link.target === '_blank') return;
    if (link.matches('.pub-title > a, .research-copy h3 a, .research-figure') && player.dataset.mode === 'mini') {
      event.preventDefault();
      openPaper(link.href);
    } else if (reader.contains(link) && link.matches('.back, .signature')) {
      event.preventDefault();
      if (link.matches('.back')) history.back();
      else {
        history.pushState(null, '', link.href);
        display(null);
      }
    }
  }, true);

  window.addEventListener('popstate', () => {
    pending?.abort();
    const url = history.state?.musicPaper;
    if (url && !papers.has(url)) { location.reload(); return; }
    if (url || !reader.hidden) display(url);
  });
  window.addEventListener('pagehide', () => pending?.abort());
})();
