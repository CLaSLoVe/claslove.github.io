document.addEventListener('click', event => {
  const opener = event.target.closest('.paper-figure-link');
  if (!opener || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;

  const gallery = opener.closest('.paper-gallery');
  const viewer = gallery.nextElementSibling;
  if (typeof viewer?.showModal !== 'function') return;
  event.preventDefault();

  const links = Array.from(gallery.querySelectorAll('.paper-figure-link'));
  const stage = viewer.querySelector('.viewer-stage');
  const slides = Array.from(stage.querySelectorAll('.viewer-original'));
  const captions = viewer.querySelector('.viewer-caption').children;
  const count = viewer.querySelector('.viewer-count');
  let index = links.indexOf(opener);
  let revision = 0;

  stage.style.aspectRatio = Math.min(...slides.map(slide => {
    const image = slide.firstElementChild;
    return Number(image.getAttribute('width')) / Number(image.getAttribute('height'));
  }));

  function select(position) {
    const focusImage = stage.contains(document.activeElement);
    slides.forEach((slide, i) => {
      slide.inert = i !== position;
      captions[i].inert = i !== position;
    });
    if (focusImage) slides[position].focus({ preventScroll: true });
    if (count) count.textContent = `${position + 1} / ${slides.length}`;
  }

  async function step(delta) {
    index = (index + delta + slides.length) % slides.length;
    const request = ++revision;
    const image = slides[index].firstElementChild;
    image.loading = 'eager';
    try {
      await image.decode();
    } catch {
      // Keep the alt text and the original-file link available on a load failure.
    }
    if (request === revision && viewer.open) select(index);
  }

  viewer.onclick = click => {
    if (click.target === viewer) viewer.close();
    const button = click.target.closest('button[data-step]');
    if (button) step(Number(button.dataset.step));
  };
  viewer.onkeydown = key => {
    if (!count || !['ArrowLeft', 'ArrowRight'].includes(key.key)) return;
    key.preventDefault();
    step(key.key === 'ArrowLeft' ? -1 : 1);
  };
  viewer.onclose = () => {
    ++revision;
    if (opener.isConnected) opener.focus({ preventScroll: true });
  };

  slides[index].firstElementChild.loading = 'eager';
  select(index);
  viewer.showModal();
});
