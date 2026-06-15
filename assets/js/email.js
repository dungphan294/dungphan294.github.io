// fallow-ignore-file unused-file
const form = document.getElementById('form');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const now = new Date();
    document.getElementById('time').value = now.toLocaleString();

    const btn = document.querySelector('[data-form-btn]');
    if (btn) { btn.disabled = true; btn.querySelector('span').textContent = 'Sending…'; }

    emailjs.sendForm('default_service', 'template_eyi7oa4', this).then(
      () => {
        alert('✅ Message sent!');
        form.reset();
        if (btn) { btn.querySelector('span').textContent = 'Send Message'; }
      },
      (err) => {
        alert('❌ Error: ' + JSON.stringify(err));
        if (btn) { btn.disabled = false; btn.querySelector('span').textContent = 'Send Message'; }
      }
    );
  });
}
