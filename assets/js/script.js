'use strict';

/* ---------- Mobile navigation ---------- */

const navToggle = document.querySelector('[data-nav-toggle]');
const siteNav = document.querySelector('[data-nav]');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------- Mark the section currently in view ---------- */

/**
 * Highlights whichever link in a group points at the section in view.
 * Links to other pages ("index.html#work") simply match no element and
 * are skipped, so the same code serves the header nav and the page rail.
 */
function trackSections(selector, rootMargin) {
  const links = [...document.querySelectorAll(selector)];
  const pairs = links
    .map((link) => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#')) return null;
      const section = document.querySelector(href);
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if (pairs.length < 2 || !('IntersectionObserver' in globalThis)) return;

  const ratios = new Map();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => ratios.set(entry.target, entry.intersectionRatio));

      let best = null;
      let bestRatio = 0;
      ratios.forEach((ratio, section) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          best = section;
        }
      });

      if (!best) return;
      pairs.forEach(({ link, section }) => {
        link.classList.toggle('current', section === best);
      });
    },
    { rootMargin, threshold: [0, 0.15, 0.4, 0.75, 1] },
  );

  pairs.forEach(({ section }) => observer.observe(section));
}

trackSections('.nav-link', '-20% 0px -65% 0px');
trackSections('.rail-link', '-15% 0px -70% 0px');

/* ---------- Repository filter ---------- */

const repoFilters = [...document.querySelectorAll('[data-filter]')];

function applyRepoFilter(category) {
  document.querySelectorAll('[data-repo-item]').forEach((item) => {
    item.hidden = category !== 'all' && item.dataset.category !== category;
  });

  const list = document.getElementById('repo-list');
  if (!list) return;

  const anyVisible = [...list.querySelectorAll('[data-repo-item]')].some((i) => !i.hidden);
  let empty = list.querySelector('[data-repo-empty]');

  if (!anyVisible && !empty) {
    empty = document.createElement('li');
    empty.className = 'repo-status';
    empty.dataset.repoEmpty = '';
    empty.dataset.i18n = 'repos.empty';
    empty.textContent = globalThis.getTranslation
      ? globalThis.getTranslation('repos.empty')
      : 'Nothing here in that category.';
    list.append(empty);
  } else if (anyVisible && empty) {
    empty.remove();
  }
}

repoFilters.forEach((btn) => {
  btn.addEventListener('click', () => {
    repoFilters.forEach((b) => b.classList.toggle('active', b === btn));
    applyRepoFilter(btn.dataset.filter);
  });
});

globalThis.applyRepoFilter = applyRepoFilter;

/* ---------- Contact form: enable submit once it is fillable ---------- */

const contactForm = document.querySelector('[data-form]');
const contactBtn = document.querySelector('[data-form-btn]');

if (contactForm && contactBtn) {
  const refresh = () => {
    contactBtn.disabled = !contactForm.checkValidity();
  };
  contactForm.addEventListener('input', refresh);
  refresh();
}
