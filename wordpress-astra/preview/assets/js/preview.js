(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('ast-mobile-toggle');
    var drawer = document.getElementById('ast-mobile-drawer');

    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        var isOpen = drawer.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    // Preview contact form validation & feedback (works offline without WP backend)
    var previewForm = document.getElementById('ap-preview-contact-form');
    if (previewForm) {
      previewForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = previewForm.querySelector('[name="name"]').value.trim();
        var email = previewForm.querySelector('[name="email"]').value.trim();
        var message = previewForm.querySelector('[name="message"]').value.trim();
        var status = previewForm.querySelector('.ap-form-status');

        status.hidden = false;
        status.className = 'ap-form-status';

        if (!name || !email || email.indexOf('@') === -1 || !message) {
          status.classList.add('ap-form-status--error');
          status.textContent = 'Please enter your name, a valid email address, and your project goals.';
          return;
        }

        status.classList.add('ap-form-status--success');
        status.textContent = 'Preview submitted! In WordPress, this saves directly to Dashboard → Enquiries and sends an email notification.';
        previewForm.reset();
      });
    }
  });
})();
