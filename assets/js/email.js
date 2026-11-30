'use strict';

/* Contact form submission via EmailJS, reporting status in the form itself. */

const emailForm = document.getElementById('form');

if (emailForm) {
  const btn = emailForm.querySelector('[data-form-btn]');
  const btnLabel = emailForm.querySelector('[data-form-btn-label]');
  const note = emailForm.querySelector('[data-form-note]');

  const t = (key, fallback) =>
    globalThis.getTranslation && globalThis.getTranslation(key) !== key
      ? globalThis.getTranslation(key)
      : fallback;

  const setNote = (state, key, fallback) => {
    if (!note) return;
    note.className = `form-note ${state}`;
    note.dataset.i18n = key;
    note.textContent = t(key, fallback);
  };

  emailForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!emailForm.checkValidity()) {
      setNote('is-error', 'form.incomplete', 'Fill in every field before sending.');
      emailForm.querySelector(':invalid')?.focus();
      return;
    }

    document.getElementById('time').value = new Date().toLocaleString();

    btn.disabled = true;
    if (btnLabel) btnLabel.textContent = t('form.sending', 'Sending…');
    setNote('', 'form.blank', '');

    emailjs.sendForm('default_service', 'template_eyi7oa4', emailForm).then(
      () => {
        emailForm.reset();
        btn.disabled = true;
        if (btnLabel) btnLabel.textContent = t('form.send', 'Send message');
        setNote('is-ok', 'form.sent', 'Message sent. I will reply to the address you gave.');
      },
      (error) => {
        console.error('EmailJS error:', error);
        btn.disabled = false;
        if (btnLabel) btnLabel.textContent = t('form.send', 'Send message');
        setNote(
          'is-error',
          'form.failed',
          'That did not send. Email dungpv.294@gmail.com directly and it will reach me.',
        );
      },
    );
  });
}
