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
    const clearError = (input) => {
      const field = input.closest('.field');
      field.classList.remove('has-error');
      field.querySelector('.field-error').textContent = '';
    };
    const showError = (input, message) => {
      const field = input.closest('.field');
      field.classList.add('has-error');
      field.querySelector('.field-error').textContent = message;
    };
    const validateField = (input) => {
      if (input.validity.valid) {
        clearError(input);
        return true;
      }
      if (input.validity.valueMissing) showError(input, 'Este campo es obligatorio.');
      else if (input.validity.typeMismatch && input.type === 'email') showError(input, 'Introduce un email válido.');
      else showError(input, 'Revisa este campo.');
      return false;
    };

    form.querySelectorAll('input[required], input[type="email"]').forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => { if (input.closest('.field').classList.contains('has-error')) validateField(input); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const required = Array.from(form.querySelectorAll('input[required], input[type="email"]'));
      const allValid = required.map(validateField).every(Boolean);
      if (!allValid) {
        required.find((i) => !i.validity.valid)?.focus();
        return;
      }
      const note = form.querySelector('.form-note');
      if (note) {
        note.textContent = 'Gracias por tu mensaje. Nos pondremos en contacto contigo lo antes posible.';
        note.classList.add('visible');
      }
      form.reset();
    });
  }
});
