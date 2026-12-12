/**
 * Appeereo Astra Child - Lightweight UI Motion & Contact Form Handler
 * Zero dependencies. Respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  function initRevealAnimations() {
    var items = document.querySelectorAll('.ap-reveal');
    if (!items.length) return;

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    document.documentElement.classList.add('ap-reveal-ready');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initContactForms() {
    var forms = document.querySelectorAll('.ap-contact-form');
    if (!forms.length || typeof appeereoData === 'undefined') return;

    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        var submitBtn = form.querySelector('button[type="submit"]');
        var statusBox = form.querySelector('.ap-form-status');
        if (!statusBox) return;

        var formData = new FormData(form);
        formData.append('action', 'appeereo_submit_enquiry');
        formData.append('nonce', appeereoData.nonce);

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.dataset.originalText = submitBtn.textContent;
          submitBtn.textContent = 'Sending...';
        }

        statusBox.hidden = true;
        statusBox.className = 'ap-form-status';

        fetch(appeereoData.ajaxUrl, {
          method: 'POST',
          body: formData,
          credentials: 'same-origin',
        })
          .then(function (res) {
            return res.json();
          })
          .then(function (data) {
            statusBox.hidden = false;
            if (data && data.success) {
              statusBox.classList.add('ap-form-status--success');
              statusBox.textContent = data.data && data.data.message
                ? data.data.message
                : 'Thank you! Our strategy team will reply within 24 hours.';
              form.reset();
            } else {
              statusBox.classList.add('ap-form-status--error');
              statusBox.textContent = (data && data.data && data.data.message)
                ? data.data.message
                : 'Please check your details and try again.';
            }
          })
          .catch(function () {
            statusBox.hidden = false;
            statusBox.classList.add('ap-form-status--error');
            statusBox.textContent = 'Connection error. Please email sakshamffdl@gmail.com or call +91 81071 90955.';
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = submitBtn.dataset.originalText || 'Send Message';
            }
          });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initRevealAnimations();
    initContactForms();
  });
})();
