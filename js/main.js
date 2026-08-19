document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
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
