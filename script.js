const lightbox = document.querySelector('#lightbox');
const surpriseDialog = document.querySelector('#surprise-dialog');
const fullPhoto = document.querySelector('#full-photo');
const confettiLayer = document.querySelector('#confetti');
let returnFocus;

function openDialog(dialog) {
  returnFocus = document.activeElement;
  dialog.showModal();
  document.body.classList.add('modal-open');
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    returnFocus?.focus();
  });
}

for (const memory of document.querySelectorAll('[data-photo]')) {
  memory.addEventListener('click', () => {
    fullPhoto.src = `assets/memory-${memory.dataset.photo}.jpg`;
    fullPhoto.alt = memory.querySelector('img').alt;
    openDialog(lightbox);
  });
}

function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  confettiLayer.replaceChildren();
  const colors = ['#a54858', '#e5b464', '#d7a8af', '#c1c7a3', '#b491bd'];
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetto';
    piece.style.cssText = `--left:${Math.random() * 100}%;--duration:${2.5 + Math.random() * 2}s;--color:${colors[i % colors.length]};--rotation:${Math.random() * 360}deg;--drift:${Math.random() * 180 - 90}px;animation-delay:${Math.random() * 0.5}s`;
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
    confettiLayer.append(piece);
  }
}

document.querySelector('#candle').addEventListener('click', (event) => {
  const cake = event.currentTarget;
  const blown = cake.classList.toggle('blown');
  cake.setAttribute('aria-label', blown ? 'Light birthday candle again' : 'Blow out birthday candle');
  document.querySelector('#wish-status').textContent = blown
    ? 'Wish sent to the universe. ನಿನ್ನ ಕನಸುಗಳು ನನಸಾಗಲಿ! ♡'
    : 'Another wish? There’s always room for more ✨';
  if (blown) celebrate();
});

document.querySelector('#surprise').addEventListener('click', () => {
  openDialog(surpriseDialog);
  celebrate();
});
