// fallow-ignore-file unused-file
// Runs synchronously before paint to prevent flash of wrong theme
document.documentElement.dataset.theme = localStorage.getItem('theme') || 'dark';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-theme-btn]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('theme', next);
    });
  });
});
