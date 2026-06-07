document.addEventListener('DOMContentLoaded', function () {
  // Carrusel simple
  const items = document.querySelectorAll('.carrusel .carrusel-item');
  let current = 0;
  let timer = null;

  function showSlide(index) {
    items.forEach((it, i) => {
      it.classList.toggle('active', i === index);
    });
    current = index;
  }

  function moveSlide(delta) {
    if (!items.length) return;
    let next = current + delta;
    if (next < 0) next = items.length - 1;
    if (next >= items.length) next = 0;
    showSlide(next);
    resetTimer();
  }

  function resetTimer() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => moveSlide(1), 4000);
  }

  if (items.length) {
    showSlide(0);
    resetTimer();
  }

  // Exponer en window para llamadas onclick en HTML
  window.moveSlide = moveSlide;
});
