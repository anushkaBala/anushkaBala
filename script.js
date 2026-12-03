'use strict';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('#starfield');
const ctx = canvas.getContext('2d');
let stars = [];
let frame;
function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(150, Math.floor(window.innerWidth / 8)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.25 + 0.25,
    alpha: Math.random() * 0.55 + 0.15,
    speed: Math.random() * 0.12 + 0.015,
    phase: Math.random() * Math.PI * 2
  }));
}
function drawStars(time = 0) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    const shimmer = reducedMotion ? 1 : 0.65 + Math.sin(time * 0.0007 + star.phase) * 0.35;
    ctx.globalAlpha = star.alpha * shimmer;
    ctx.fillStyle = star.radius > 1.1 ? '#b9a7ff' : '#c8f7f0';
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
    if (!reducedMotion) {
      star.y += star.speed;
      if (star.y > window.innerHeight) { star.y = -2; star.x = Math.random() * window.innerWidth; }
    }
  }
  ctx.globalAlpha = 1;
  if (!reducedMotion) frame = requestAnimationFrame(drawStars);
}
resizeStars(); drawStars();
window.addEventListener('resize', () => { cancelAnimationFrame(frame); resizeStars(); drawStars(); });

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Toggle navigation');
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Toggle navigation');
  menuButton.textContent = '☰';
}));

const revealTargets = document.querySelectorAll('.section-heading, .about-copy, .stats-grid, .project-card, .timeline-item, .skills-intro, .skill-group, .award-card, .cert-strip, .contact-grid');
revealTargets.forEach((element) => element.classList.add('reveal'));
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else revealTargets.forEach((element) => element.classList.add('visible'));

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((button) => button.addEventListener('click', () => {
  filterButtons.forEach((item) => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  projectCards.forEach((card) => {
    const categories = card.dataset.category.split(' ');
    card.hidden = filter !== 'all' && !categories.includes(filter);
  });
}));

const numberObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const node = entry.target;
    const target = Number(node.dataset.count);
    const decimal = target % 1 !== 0;
    if (reducedMotion) node.textContent = decimal ? target.toFixed(1) : target.toLocaleString();
    else {
      const start = performance.now();
      const duration = 1250;
      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        node.textContent = decimal ? value.toFixed(1) : Math.round(value).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }
    observer.unobserve(node);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach((node) => numberObserver.observe(node));
document.querySelector('#year').textContent = new Date().getFullYear();
