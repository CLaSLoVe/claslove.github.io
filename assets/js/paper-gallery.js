document.addEventListener('click', event => {
  const opener = event.target.closest('.paper-figure-link');
  if (!opener || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;

  const gallery = opener.closest('.paper-gallery');
  const viewer = gallery.nextElementSibling;
  if (typeof viewer?.showModal !== 'function') return;
  event.preventDefault();

  const links = Array.from(gallery.querySelectorAll('.paper-figure-link'));
  const original = viewer.querySelector('.viewer-original');
  const caption = viewer.querySelector('.viewer-caption');
  const count = viewer.querySelector('.viewer-count');
  let index = links.indexOf(opener);

  function show(position) {
    index = (position + links.length) % links.length;
    const link = links[index];
    const image = new Image();
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    original.href = link.href;
    original.replaceChildren(image);
    caption.textContent = link.closest('figure').querySelector('[itemprop="caption"]')?.textContent || '';
    if (count) count.textContent = `${index + 1} / ${links.length}`;
  }

  viewer.onclick = click => {
    if (click.target === viewer) viewer.close();
    const step = click.target.closest('button[data-step]');
    if (step) show(index + Number(step.dataset.step));
  };
  viewer.onkeydown = key => {
    if (!count || !['ArrowLeft', 'ArrowRight'].includes(key.key)) return;
    key.preventDefault();
    show(index + (key.key === 'ArrowLeft' ? -1 : 1));
  };
  viewer.onclose = () => {
    if (opener.isConnected) opener.focus({ preventScroll: true });
  };

  show(index);
  viewer.showModal();
});
