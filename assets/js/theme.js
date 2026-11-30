// Runs before first paint so the correct theme is set without a flash.
// The design is dark-first, so dark is the default; a stored choice wins.
(function () {
  'use strict';

  var stored = null;
  try {
    stored = localStorage.getItem('theme');
  } catch (err) {
    // Private browsing or blocked storage — fall through to the default.
  }

  document.documentElement.dataset.theme = stored === 'light' ? 'light' : 'dark';

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-theme-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem('theme', next);
        } catch (err) {
          // Choice applies to this page view only.
        }
      });
    });
  });
})();
