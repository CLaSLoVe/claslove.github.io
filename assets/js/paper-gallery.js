// Images use object-fit: contain, so their painted bounds can be smaller than their box.
function paperImageBounds(image) {
  const box = image.getBoundingClientRect();
  const ratio = Number(image.getAttribute('width')) / Number(image.getAttribute('height'));
  const width = Math.min(box.width, box.height * ratio);
  const height = width / ratio;
  return { x: box.x + (box.width - width) / 2, y: box.y + (box.height - height) / 2, width, height };
}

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

  function zoom(returning) {
    const moving = viewer.querySelector('.viewer-flight');
    const inFlight = moving?.getBoundingClientRect();
    moving?.remove();
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

    const selected = slides.findIndex(slide => !slide.inert);
    const thumbnail = links[selected].querySelector('img');
    const small = paperImageBounds(thumbnail);
    const large = paperImageBounds(slides[selected].firstElementChild);
    if (!thumbnail.naturalWidth || !small.width || !large.width || small.y >= innerHeight || small.y + small.height <= 0) return;
    const start = inFlight || (returning ? large : small);
    const end = returning ? small : large;
    const copy = new Image();
    copy.className = 'viewer-flight';
    copy.alt = '';
    copy.src = thumbnail.currentSrc || thumbnail.src;
    Object.assign(copy.style, { left: `${end.x}px`, top: `${end.y}px`, width: `${end.width}px`, height: `${end.height}px` });
    viewer.append(copy);
    const transform = `translate(${start.x - end.x}px, ${start.y - end.y}px) scale(${start.width / end.width})`;
    const animation = copy.animate([{ transform }, { transform: 'none' }], {
      duration: returning ? 215 : 300,
      easing: returning ? 'cubic-bezier(.4,0,.3,1)' : 'cubic-bezier(.18,.78,.24,1)'
    });
    animation.finished.then(() => copy.remove(), () => copy.remove());
  }

  const ratios = slides.map(slide => {
    const image = slide.firstElementChild;
    return Number(image.getAttribute('width')) / Number(image.getAttribute('height'));
  });
  const widest = Math.max(...ratios);
  viewer.style.setProperty('--widest-ratio', widest);
  // A shared frame between the two extreme aspect ratios keeps the controls still.
  stage.style.aspectRatio = Math.sqrt(Math.min(...ratios) * widest);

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
    viewer.querySelector('.viewer-flight')?.remove();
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
    if (click.target === viewer) {
      zoom(true);
      viewer.close();
    }
    const button = click.target.closest('button[data-step]');
    if (button) step(Number(button.dataset.step));
  };
  viewer.oncancel = viewer.onsubmit = () => zoom(true);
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
  zoom(false);
});
