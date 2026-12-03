'use strict';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('#starfield');
const ctx = canvas.getContext('2d');
let stars = [];
let meteors = [];
let animationFrame;
let lastMeteor = 0;

// The GitHub avatar keeps the portrait in sync with Anushka's public profile.
const avatarUrl = 'https://avatars.githubusercontent.com/u/186675674?v=4';
const heroArt = document.querySelector('.hero-art');
if (heroArt) {
  const portrait = document.createElement('a');
  portrait.className = 'profile-orbit';
  portrait.href = 'https://github.com/anushkaBala';
  portrait.target = '_blank';
  portrait.rel = 'noreferrer';
  portrait.setAttribute('aria-label', 'Visit Anushka Bala’s GitHub profile');
  portrait.innerHTML = `<span class="portrait-halo"></span><img src="${avatarUrl}" alt="Anushka Bala" /><span class="portrait-tag"><i></i> PLAYER 01 · ANUSHKA</span>`;
  heroArt.append(portrait);
}

// Load the extra visual layer separately so the portfolio stays dependency-free.
const enhancementStyles = document.createElement('link');
enhancementStyles.rel = 'stylesheet';
enhancementStyles.href = 'enhancements.css';
document.head.append(enhancementStyles);

function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(230, Math.floor(window.innerWidth / 5));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.5 + 0.3,
    alpha: Math.random() * 0.65 + 0.15,
    speed: Math.random() * 0.16 + 0.025,
    phase: Math.random() * Math.PI * 2,
    hue: Math.random() > 0.82 ? 285 : Math.random() > 0.5 ? 175 : 220
  }));
  meteors = [];
}

function addMeteor() {
  const startX = Math.random() * window.innerWidth;
  meteors.push({ x: startX, y: -15, length: Math.random() * 75 + 40, speed: Math.random() * 5 + 5, opacity: 1 });
}

function drawStars(time = 0) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    const shimmer = reducedMotion ? 1 : 0.45 + (Math.sin(time * 0.0014 + star.phase) + 1) * 0.275;
    ctx.globalAlpha = star.alpha * shimmer;
    ctx.fillStyle = `hsl(${star.hue} 100% ${star.radius > 1.2 ? 83 : 76}%)`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
    if (star.radius > 1.35 && shimmer > 0.83) {
      ctx.globalAlpha = star.alpha * shimmer * 0.48;
      ctx.fillRect(star.x - 4, star.y - 0.5, 8, 1);
      ctx.fillRect(star.x - 0.5, star.y - 4, 1, 8);
    }
    if (!reducedMotion) {
      star.y += star.speed;
      if (star.y > window.innerHeight + 2) { star.y = -2; star.x = Math.random() * window.innerWidth; }
    }
  }
  if (!reducedMotion && time - lastMeteor > 1900 + Math.random() * 1700) {
    addMeteor();
    lastMeteor = time;
  }
  meteors = meteors.filter((meteor) => meteor.opacity > 0 && meteor.x < window.innerWidth + 100 && meteor.y < window.innerHeight + 100);
  meteors.forEach((meteor) => {
    const gradient = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.length, meteor.y + meteor.length);
    gradient.addColorStop(0, `rgba(199, 183, 255, ${meteor.opacity})`);
    gradient.addColorStop(1, 'rgba(131, 240, 226, 0)');
    ctx.globalAlpha = meteor.opacity;
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(meteor.x, meteor.y);
    ctx.lineTo(meteor.x - meteor.length, meteor.y + meteor.length);
    ctx.stroke();
    if (!reducedMotion) {
      meteor.x += meteor.speed;
      meteor.y += meteor.speed;
      meteor.opacity -= 0.009;
    }
  });
  ctx.globalAlpha = 1;
  if (!reducedMotion) animationFrame = requestAnimationFrame(drawStars);
}

resizeStars();
drawStars();
window.addEventListener('resize', () => {
  cancelAnimationFrame(animationFrame);
  resizeStars();
  drawStars();
});

// Gentle pointer parallax gives the hero illustration a little depth.
if (!reducedMotion && heroArt && window.matchMedia('(pointer: fine)').matches) {
  heroArt.addEventListener('pointermove', (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.setProperty('--pointer-x', `${x * 12}px`);
    heroArt.style.setProperty('--pointer-y', `${y * 12}px`);
  });
  heroArt.addEventListener('pointerleave', () => {
    heroArt.style.setProperty('--pointer-x', '0px');
    heroArt.style.setProperty('--pointer-y', '0px');
  });
}

// Click anywhere to pop a small, decorative pixel-star burst.
if (!reducedMotion) {
  window.addEventListener('pointerdown', (event) => {
    if (event.target.closest('a, button')) return;
    const burst = document.createElement('span');
    burst.className = 'click-burst';
    burst.style.left = `${event.clientX}px`;
    burst.style.top = `${event.clientY}px`;
    burst.setAttribute('aria-hidden', 'true');
    document.body.append(burst);
    window.setTimeout(() => burst.remove(), 750);
  }, { passive: true });
}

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
