document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('.has-dropdown > .dropdown-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        btn.parentElement.classList.toggle('open');
      }
    });
  });

  const carousel = document.querySelector('.carousel');
  if (carousel) {
    const step = () => carousel.querySelector('.car-item').offsetWidth + 18;
    document.querySelector('.car-btn.prev')?.addEventListener('click', () => carousel.scrollBy({ left: -step(), behavior: 'smooth' }));
    document.querySelector('.car-btn.next')?.addEventListener('click', () => carousel.scrollBy({ left: step(), behavior: 'smooth' }));
  }

  const form = document.querySelector('.contact-form form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector('.form-note');
      if (note) {
        note.textContent = 'Gracias por tu mensaje. Nos pondremos en contacto contigo lo antes posible.';
        note.classList.add('visible');
      }
      form.reset();
    });
  }
});
