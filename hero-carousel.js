const carousel = document.querySelector('[data-hero-carousel]');

if (carousel) {
  const slides = [...carousel.querySelectorAll('.hero-carousel-slide')];
  const dots = [...carousel.querySelectorAll('[data-carousel-dot]')];
  const interval = 5000;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;
  let rotationTimer;
  let pointerStart = null;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
      slide.inert = !isActive;
    });
    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-pressed', String(isActive));
    });
  }

  function stopRotation() {
    clearInterval(rotationTimer);
  }

  function startRotation() {
    stopRotation();
    if (slides.length > 1 && !reducedMotion.matches && !document.hidden) {
      rotationTimer = setInterval(() => showSlide(activeIndex + 1), interval);
    }
  }

  dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.carouselDot))));

  carousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  carousel.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    pointerStart = { x: event.clientX, y: event.clientY };
  });
  carousel.addEventListener('pointerup', event => {
    if (!pointerStart) return;
    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      showSlide(activeIndex + (deltaX < 0 ? 1 : -1));
    }
    pointerStart = null;
  });
  carousel.addEventListener('pointercancel', () => { pointerStart = null; });

  carousel.addEventListener('mouseenter', stopRotation);
  carousel.addEventListener('mouseleave', startRotation);
  carousel.addEventListener('focusin', stopRotation);
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) startRotation();
  });
  document.addEventListener('visibilitychange', startRotation);
  reducedMotion.addEventListener?.('change', startRotation);

  showSlide(0);
  startRotation();
}