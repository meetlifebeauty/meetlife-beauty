document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
if (menu && nav) {
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });
}

/* The portfolio is accessible without JavaScript: links open the full original photo.
   On supported browsers, an accessible dialog offers a larger view and navigation. */
(() => {
  const viewer = document.querySelector('.portfolio-viewer');
  const links = [...document.querySelectorAll('.portfolio-image')];
  if (!viewer || !links.length || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('.viewer-photo');
  const caption = viewer.querySelector('#viewer-caption');
  const position = viewer.querySelector('.viewer-position');
  const close = viewer.querySelector('.viewer-close');
  let index = 0;
  let sourceLink = null;
  const show = next => {
    index = (next + links.length) % links.length;
    const link = links[index];
    const thumb = link.querySelector('img');
    image.src = link.href;
    image.alt = thumb.alt;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
    position.textContent = (index + 1) + ' / ' + links.length;
  };
  links.forEach((link, i) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    sourceLink = link;
    show(i);
    viewer.showModal();
    document.body.classList.add('viewer-open');
    close.focus();
  }));
  viewer.querySelector('.viewer-prev').addEventListener('click', () => show(index - 1));
  viewer.querySelector('.viewer-next').addEventListener('click', () => show(index + 1));
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    sourceLink?.focus({preventScroll:true});
  });
})();
