const dialog = document.querySelector('dialog');
const figure = dialog.querySelector('figure');
const fullImage = figure.querySelector('img');
const caption = figure.querySelector('figcaption');
const links = [...document.querySelectorAll('[data-image]')];
let current = 0;

function show(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  const label = link.querySelector('img').alt;
  fullImage.src = link.href;
  fullImage.alt = label;
  caption.textContent = label;
}

for (const [index, link] of links.entries()) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    show(index);
    dialog.showModal();
  });
}

dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.querySelector('.previous').addEventListener('click', () => show(current - 1));
dialog.querySelector('.next').addEventListener('click', () => show(current + 1));
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});
dialog.addEventListener('close', () => {
  links[current]?.focus();
  fullImage.removeAttribute('src');
});
