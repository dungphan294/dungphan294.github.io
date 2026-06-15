// fallow-ignore-file unused-file
'use strict';

// Sidebar toggle
const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');
if (sidebarBtn) {
  sidebarBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
}

// Tab navigation — use data-page-target to stay i18n-safe
const navLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

navLinks.forEach(link => {
  link.addEventListener('click', function () {
    const target = this.dataset.pageTarget;
    pages.forEach(page => page.classList.toggle('active', page.dataset.page === target));
    navLinks.forEach(l => l.classList.toggle('active', l === this));
    window.scrollTo(0, 0);
    const activePage = [...pages].find(p => p.classList.contains('active'));
    globalThis.animateTabIn?.(activePage);
  });
});

// Portfolio filter — desktop buttons
const filterBtns = document.querySelectorAll('[data-filter-btn]');

function applyFilter(category) {
  document.querySelectorAll('[data-filter-item]').forEach(item => {
    item.classList.toggle('active', category === 'all' || item.dataset.category === category);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    const selected = this.dataset.filterValue;
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    applyFilter(selected);
    globalThis.animateCards?.();
    const selectValue = document.querySelector('[data-select-value]');
    if (selectValue) selectValue.textContent = this.textContent;
  });
});

// Portfolio filter — mobile select dropdown
const selectBox = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');

if (selectBox) {
  selectBox.addEventListener('click', () => selectBox.classList.toggle('active'));

  selectItems.forEach(item => {
    item.addEventListener('click', function () {
      const selected = this.dataset.selectValue;
      document.querySelector('[data-select-value]').textContent = this.textContent;
      selectBox.classList.remove('active');
      applyFilter(selected);
      globalThis.animateCards?.();
      filterBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.filterValue === selected));
    });
  });
}

// Contact form — enable submit only when all required fields are filled
const contactForm = document.querySelector('[data-form]');
const contactInputs = document.querySelectorAll('[data-form-input]');
const contactBtn = document.querySelector('[data-form-btn]');

if (contactForm && contactBtn) {
  contactInputs.forEach(input => {
    input.addEventListener('input', () => {
      contactBtn.disabled = !contactForm.checkValidity();
    });
  });
}
