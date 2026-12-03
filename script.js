'use strict';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('#starfield');
const ctx = canvas.getContext('2d');
let stars = [];
let meteors = [];
let animationFrame;
let lastMeteor = 0;

// Prefer the supplied portrait at this path, and fall back to the public GitHub avatar.
const avatarUrl = 'images/anushka-bala.jpg';
const heroArt = document.querySelector('.hero-art');
if (heroArt) {
  const portrait = document.createElement('a');
  portrait.className = 'profile-orbit';
  portrait.href = 'https://github.com/anushkaBala';
  portrait.target = '_blank';
  portrait.rel = 'noreferrer';
  portrait.setAttribute('aria-label', 'Visit Anushka Bala’s GitHub profile');
  portrait.innerHTML = `<span class="portrait-halo"></span><img src="${avatarUrl}" alt="Portrait of Anushka Bala" /><span class="portrait-tag"><i></i> PLAYER 01 · ANUSHKA</span>`;
  const portraitImage = portrait.querySelector('img');
  portraitImage.addEventListener('error', () => {
    portraitImage.src = 'https://avatars.githubusercontent.com/u/186675674?v=4';
  }, { once: true });
  heroArt.append(portrait);
}

const enhancementStyles = document.createElement('link');
enhancementStyles.rel = 'stylesheet';
enhancementStyles.href = 'enhancements.css';
document.head.append(enhancementStyles);
const resumeStyles = document.createElement('link');
resumeStyles.rel = 'stylesheet';
resumeStyles.href = 'resume-enhancements.css';
document.head.append(resumeStyles);

function makeProjectCard({ category, number, type, status, title, description, tags, url, metrics }) {
  const card = document.createElement('article');
  card.className = 'project-card resume-project-card';
  card.dataset.category = category;
  const safeTags = tags.map((tag) => `<span>${tag}</span>`).join('');
  const safeMetrics = metrics.map((metric) => `<span class="metric-chip">${metric}</span>`).join('');
  card.innerHTML = `<div class="project-visual resume-visual resume-visual-${number}"><span class="visual-label">${type} / ${number}</span><div class="resume-visual-core" aria-hidden="true">${number}</div><span class="visual-index">${number}</span></div><div class="project-info"><div class="project-topline"><span>${type}</span><span class="project-status"><i></i> ${status}</span></div><h3>${title}</h3><p>${description}</p><div class="metric-row">${safeMetrics}</div><div class="tag-row">${safeTags}</div><a class="card-link" href="${url}" target="_blank" rel="noreferrer">VIEW MISSION <span>↗</span></a></div>`;
  return card;
}

// Add the résumé projects which weren't in the original featured grid.
const projectGrid = document.querySelector('.project-grid');
if (projectGrid) {
  [
    {
      category: 'ai impact', number: '007', type: 'CROWD SAFETY AI', status: 'SHIPPED', title: 'JanRakshak · Crowd Safety',
      description: 'Spatiotemporal crowd-anomaly analysis with OpenCV and LSTM, designed to flag stampede risk from CCTV streams and deliver rapid alerts through Dockerized FastAPI services.',
      metrics: ['85% DETECTION ACCURACY', '100+ CCTV STREAMS', '<300 MS ALERTS'], tags: ['PYTHON', 'OPENCV', 'LSTM', 'FASTAPI'], url: 'https://github.com/anushkaBala/STAMPEDE-DETECTION'
    },
    {
      category: 'ai engineering', number: '008', type: 'EMAIL SECURITY', status: 'SHIPPED', title: 'Phishing Detection Platform',
      description: 'A TensorFlow and Flask email-security platform combining NLP classification with protected REST APIs and encrypted storage to help detect phishing attempts at scale.',
      metrics: ['96% LOWER THREAT SUCCESS', '2K EMAILS / SEC', '<180 MS API'], tags: ['TENSORFLOW', 'FLASK', 'NLP', 'POSTGRESQL'], url: 'https://github.com/anushkaBala/PHISHING'
    },
    {
      category: 'ai', number: '009', type: 'HEALTHCARE ML', status: 'RESEARCH', title: 'Thyroid Recurrence Prediction',
      description: 'Analyzed clinical data and built a voting ensemble to predict thyroid disease recurrence, using SHAP feature importance to make model outputs easier to interpret.',
      metrics: ['ENSEMBLE MODEL', 'EXPLAINABLE AI'], tags: ['SCIKIT-LEARN', 'XGBOOST', 'LIGHTGBM', 'SHAP'], url: 'https://github.com/anushkaBala?tab=repositories'
    }
  ].forEach((project) => projectGrid.append(makeProjectCard(project)));
}

// Add the personal details and after-hours developer energy from the updated résumé.
const heroCopy = document.querySelector('.hero-copy');
if (heroCopy) {
  const nightOwl = document.createElement('div');
  nightOwl.className = 'night-owl-note';
  nightOwl.innerHTML = '<span class="coffee-icon" aria-hidden="true">☕</span><span><strong>COFFEE IN. CODE OUT.</strong><small>Night-owl ideas, shipped by daylight.</small></span><span class="owl-moon" aria-hidden="true">☾</span>';
  const heroMeta = heroCopy.querySelector('.hero-meta');
  if (heroMeta) heroMeta.after(nightOwl);
}

// Correct the displayed win count to the three first-place wins listed in the résumé.
document.querySelectorAll('.stat-card').forEach((card) => {
  const label = card.querySelector('.stat-label');
  const value = card.querySelector('.stat-number');
  if (label?.textContent.includes('HACKATHON') && value) {
    value.dataset.count = '3';
    value.textContent = '0';
    label.textContent = 'FIRST-PLACE WINS';
  }
});

// Add LeetCode, university email, and phone to the existing secure contact panel.
const contactPanel = document.querySelector('.contact-panel');
if (contactPanel) {
  const rows = [
    ['LEETCODE', '<a href="https://leetcode.com/anushka" target="_blank" rel="noreferrer">LEETCODE.COM/ANUSHKA ↗</a>'],
    ['UNIVERSITY EMAIL', '<a href="mailto:anushka_bala@srmap.edu.in">ANUSHKA_BALA@SRMAP.EDU.IN ↗</a>'],
    ['PHONE', '<a href="tel:+918294770351">+91 82947 70351 ↗</a>']
  ];
  const signal = contactPanel.querySelector('.signal-line');
  rows.forEach(([label, link]) => {
    const row = document.createElement('div');
    row.className = 'contact-row';
    row.innerHTML = `<span>${label}</span>${link}`;
    contactPanel.insertBefore(row, signal);
  });
}

// Keep the verified LinkedIn URL consistent throughout the page.
document.querySelectorAll('a[href*="linkedin.com"]').forEach((link) => {
  link.href = 'https://www.linkedin.com/in/anushka-bala-0a7b8b27a/';
});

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
  meteors.push({ x: Math.random() * window.innerWidth, y: -15, length: Math.random() * 75 + 40, speed: Math.random() * 5 + 5, opacity: 1 });
}
function drawStars(time = 0) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    const shimmer = reducedMotion ? 1 : 0.45 + (Math.sin(time * 0.0014 + star.phase) + 1) * 0.275;
    ctx.globalAlpha = star.alpha * shimmer;
    ctx.fillStyle = `hsl(${star.hue} 100% ${star.radius > 1.2 ? 83 : 76}%)`;
    ctx.beginPath(); ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2); ctx.fill();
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
  if (!reducedMotion && time - lastMeteor > 1900 + Math.random() * 1700) { addMeteor(); lastMeteor = time; }
  meteors = meteors.filter((meteor) => meteor.opacity > 0 && meteor.x < window.innerWidth + 100 && meteor.y < window.innerHeight + 100);
  meteors.forEach((meteor) => {
    const gradient = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.length, meteor.y + meteor.length);
    gradient.addColorStop(0, `rgba(199, 183, 255, ${meteor.opacity})`); gradient.addColorStop(1, 'rgba(131, 240, 226, 0)');
    ctx.globalAlpha = meteor.opacity; ctx.strokeStyle = gradient; ctx.lineWidth = 1.5; ctx.beginPath();
    ctx.moveTo(meteor.x, meteor.y); ctx.lineTo(meteor.x - meteor.length, meteor.y + meteor.length); ctx.stroke();
    if (!reducedMotion) { meteor.x += meteor.speed; meteor.y += meteor.speed; meteor.opacity -= 0.009; }
  });
  ctx.globalAlpha = 1;
  if (!reducedMotion) animationFrame = requestAnimationFrame(drawStars);
}
resizeStars(); drawStars();
window.addEventListener('resize', () => { cancelAnimationFrame(animationFrame); resizeStars(); drawStars(); });

if (!reducedMotion && heroArt && window.matchMedia('(pointer: fine)').matches) {
  heroArt.addEventListener('pointermove', (event) => {
    const bounds = heroArt.getBoundingClientRect();
    heroArt.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 12}px`);
    heroArt.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 12}px`);
  });
  heroArt.addEventListener('pointerleave', () => { heroArt.style.setProperty('--pointer-x', '0px'); heroArt.style.setProperty('--pointer-y', '0px'); });
}
if (!reducedMotion) window.addEventListener('pointerdown', (event) => {
  if (event.target.closest('a, button')) return;
  const burst = document.createElement('span'); burst.className = 'click-burst';
  burst.style.left = `${event.clientX}px`; burst.style.top = `${event.clientY}px`; burst.setAttribute('aria-hidden', 'true'); document.body.append(burst);
  window.setTimeout(() => burst.remove(), 750);
}, { passive: true });

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Toggle navigation'); menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Toggle navigation'); menuButton.textContent = '☰';
}));

const revealTargets = document.querySelectorAll('.section-heading, .about-copy, .stats-grid, .project-card, .timeline-item, .skills-intro, .skill-group, .award-card, .cert-strip, .contact-grid, .night-owl-note');
revealTargets.forEach((element) => element.classList.add('reveal'));
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else revealTargets.forEach((element) => element.classList.add('visible'));

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((button) => button.addEventListener('click', () => {
  filterButtons.forEach((item) => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  projectCards.forEach((card) => { card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter); });
}));

const numberObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  const node = entry.target; const target = Number(node.dataset.count); const decimal = target % 1 !== 0;
  if (reducedMotion) node.textContent = decimal ? target.toFixed(1) : target.toLocaleString();
  else {
    const start = performance.now();
    const update = (now) => {
      const progress = Math.min((now - start) / 1250, 1); const eased = 1 - Math.pow(1 - progress, 3); const value = target * eased;
      node.textContent = decimal ? value.toFixed(1) : Math.round(value).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }
  observer.unobserve(node);
}), { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach((node) => numberObserver.observe(node));
document.querySelector('#year').textContent = new Date().getFullYear();
