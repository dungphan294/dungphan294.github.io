// fallow-ignore-file unused-file
'use strict';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.sidebar',        { x: -60, opacity: 0, duration: 0.9 })
    .from('.main-content',   { x:  60, opacity: 0, duration: 0.9 }, '<')
    .from('.avatar-box',     { scale: 0.6, opacity: 0, duration: 0.7, ease: 'back.out(2)' }, '-=0.5')
    .from('.info-content',   { y: 15, opacity: 0, duration: 0.5 }, '-=0.4')
    .from('[data-nav-link]', { y: -20, opacity: 0, stagger: 0.08, duration: 0.5 }, '-=0.3');

  gsap.from('.about .about-text p', {
    y: 25, opacity: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out', delay: 0.7,
  });
  gsap.from('.about .service-item', {
    y: 30, opacity: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out', delay: 0.9,
  });
});

globalThis.animateTabIn = function (page) {
  gsap.fromTo(page,
    { y: 22, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', clearProps: 'all' }
  );

  const target = page.dataset.page;
  if (target === 'resume') {
    gsap.from(page.querySelectorAll('.timeline-item'),
      { x: -25, opacity: 0, stagger: 0.08, duration: 0.45, delay: 0.1, ease: 'power2.out' });
    gsap.from(page.querySelectorAll('.skill-category-block'),
      { y: 20, opacity: 0, stagger: 0.06, duration: 0.4, delay: 0.2, ease: 'power2.out' });
    gsap.from(page.querySelectorAll('.extra-card'),
      { scale: 0.95, opacity: 0, stagger: 0.08, duration: 0.4, delay: 0.3, ease: 'power2.out' });
  } else if (target === 'contact') {
    gsap.from(page.querySelectorAll('.contact-info-item'),
      { x: -20, opacity: 0, stagger: 0.08, duration: 0.4, delay: 0.1, ease: 'power2.out' });
    gsap.from(page.querySelector('.contact-form'),
      { y: 20, opacity: 0, duration: 0.5, delay: 0.2, ease: 'power2.out' });
  }
};

globalThis.animateCards = function () {
  const cards = document.querySelectorAll('[data-filter-item].active');
  if (!cards.length) return;
  gsap.fromTo(cards,
    { y: 30, opacity: 0, scale: 0.96 },
    { y: 0, opacity: 1, scale: 1, stagger: { amount: 0.35 }, duration: 0.4, ease: 'power2.out', clearProps: 'all' }
  );
};
