'use strict';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.querySelector('#starfield');
const ctx = canvas.getContext('2d');
let stars = [];
let meteors = [];
let animationFrame;
let lastMeteor = 0;

// Prefer Anushka's supplied portrait path; fall back to her public GitHub avatar.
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
  portraitImage.addEventListener('error', () => { portraitImage.src = 'https://avatars.githubusercontent.com/u/186675674?v=4'; }, { once: true });
  heroArt.append(portrait);
}

['enhancements.css', 'resume-enhancements.css', 'showcase.css'].forEach((href) => {
  const style = document.createElement('link'); style.rel = 'stylesheet'; style.href = href; document.head.append(style);
});

// Give the opening screen a stronger, more personal pitch.
const heroCopy = document.querySelector('.hero-copy');
if (heroCopy) {
  const eyebrow = heroCopy.querySelector('.eyebrow');
  if (eyebrow) eyebrow.innerHTML = '<span class="status-pulse"></span> COFFEE-FUELED ENGINEER <span class="eyebrow-line"></span> NIGHT OWL · EARTH';
  const heading = heroCopy.querySelector('h1');
  if (heading) heading.innerHTML = 'I build AI that<br /><span class="gradient-text">protects people</span><br />and ideas that<br />move us forward<span class="cursor">_</span>';
  const intro = heroCopy.querySelector('.hero-intro');
  if (intro) intro.innerHTML = 'I’m <strong>Anushka Bala</strong> — a full-stack developer and AI builder creating thoughtful products that solve real problems. From safer railway stations to resilient systems, I turn ambitious ideas into technology people can trust.';
  const heroMeta = heroCopy.querySelector('.hero-meta');
  if (heroMeta) heroMeta.innerHTML = '<span><i class="meta-icon">⌁</i> SRM UNIVERSITY AP</span><span><i class="meta-icon">✳</i> GPA 8.9 / 10</span><span><i class="meta-icon">☾</i> COFFEE AFTER DARK</span>';
  if (heroMeta && !heroCopy.querySelector('.night-owl-note')) {
    const note = document.createElement('div'); note.className = 'night-owl-note';
    note.innerHTML = '<span class="coffee-icon" aria-hidden="true">☕</span><span><strong>COFFEE IN. CODE OUT.</strong><small>Night-owl ideas, shipped with purpose.</small></span><span class="owl-moon" aria-hidden="true">☾</span>';
    heroMeta.after(note);
  }
}

// Render an animated point-cloud nebula inspired by the supplied visual reference.
if (heroArt) {
  heroArt.querySelectorAll('.orbit, .planet, .satellite, .float-chip, .art-caption').forEach((element) => element.classList.add('old-space-art'));
  const stage = document.createElement('canvas'); stage.className = 'particle-stage'; stage.setAttribute('aria-hidden', 'true'); heroArt.prepend(stage);
  const particleContext = stage.getContext('2d');
  let particles = []; let stageWidth = 0; let stageHeight = 0; let stageFrame;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  function seedParticles() {
    const rect = heroArt.getBoundingClientRect(); stageWidth = rect.width; stageHeight = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    stage.width = Math.round(stageWidth * dpr); stage.height = Math.round(stageHeight * dpr);
    stage.style.width = `${stageWidth}px`; stage.style.height = `${stageHeight}px`;
    particleContext.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(1150, Math.max(580, Math.round(stageWidth * 1.9)));
    particles = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const radial = Math.pow(Math.random(), .64);
      return { angle, radial, seed: Math.random() * Math.PI * 2, size: Math.random() * 1.3 + .3, warm: Math.random(), drift: (Math.random() - .5) * .16 };
    });
  }
  function renderNebula(time = 0) {
    particleContext.clearRect(0, 0, stageWidth, stageHeight);
    pointer.x += (pointer.tx - pointer.x) * .035; pointer.y += (pointer.ty - pointer.y) * .035;
    const cx = stageWidth * (.51 + pointer.x * .012); const cy = stageHeight * (.49 + pointer.y * .012);
    const phase = reducedMotion ? 0 : time * .00012;
    particleContext.globalCompositeOperation = 'lighter';
    for (const point of particles) {
      const twist = point.angle + phase * (1.2 - point.radial) + point.drift * time * .0001;
      const ripple = 1 + Math.sin(twist * 4 + point.seed + phase * 4) * .075;
      const r = point.radial * ripple;
      const x = cx + Math.cos(twist) * r * stageWidth * .48;
      const y = cy + Math.sin(twist) * r * stageHeight * (.27 + .06 * Math.sin(twist * 2));
      const core = Math.max(0, 1 - point.radial);
      const shimmer = reducedMotion ? .8 : .48 + (Math.sin(time * .0015 + point.seed) + 1) * .26;
      const hue = point.warm < .18 + core * .54 ? 34 + Math.sin(time * .0007 + point.seed) * 8 : point.warm > .82 ? 184 : 192;
      particleContext.globalAlpha = shimmer * (.38 + core * .72);
      particleContext.fillStyle = `hsl(${hue} 100% ${point.warm < .35 && core > .28 ? 69 : 67}%)`;
      particleContext.beginPath(); particleContext.arc(x, y, point.size * (1 + core * .65), 0, Math.PI * 2); particleContext.fill();
    }
    const glow = particleContext.createRadialGradient(cx, cy, 1, cx, cy, stageWidth * .35);
    glow.addColorStop(0, 'rgba(255,132,49,.16)'); glow.addColorStop(.24, 'rgba(255,146,69,.055)'); glow.addColorStop(.65, 'rgba(30,204,217,.035)'); glow.addColorStop(1, 'rgba(0,0,0,0)');
    particleContext.globalAlpha = 1; particleContext.fillStyle = glow; particleContext.fillRect(0, 0, stageWidth, stageHeight);
    particleContext.globalCompositeOperation = 'source-over';
    if (!reducedMotion) stageFrame = requestAnimationFrame(renderNebula);
  }
  seedParticles(); renderNebula();
  window.addEventListener('resize', () => { cancelAnimationFrame(stageFrame); seedParticles(); renderNebula(); });
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    heroArt.addEventListener('pointermove', (event) => { const rect = heroArt.getBoundingClientRect(); pointer.tx = (event.clientX - rect.left) / rect.width - .5; pointer.ty = (event.clientY - rect.top) / rect.height - .5; });
    heroArt.addEventListener('pointerleave', () => { pointer.tx = 0; pointer.ty = 0; });
  }
}

// Order the portfolio as requested, then leave the remaining original projects after it.
const projectGrid = document.querySelector('.project-grid');
if (projectGrid) {
  const order = ['S.A.F.E. Rail', 'JanRakshak · Crowd Safety', 'Social Signal Agent', 'Krishi Jyothi', 'Phishing Detection Platform', 'WebHook-Dehook', 'QueueCTL', 'Quiz Leaderboard', 'Thyroid Recurrence Prediction'];
  const cards = [...projectGrid.querySelectorAll('.project-card')];
  const rank = (card) => { const title = card.querySelector('h3')?.textContent.trim(); const index = order.indexOf(title); return index < 0 ? order.length : index; };
  cards.sort((a, b) => rank(a) - rank(b)).forEach((card) => projectGrid.append(card));
}

// Add résumé details, links, and accurate first-place wins.
document.querySelectorAll('.stat-card').forEach((card) => {
  const label = card.querySelector('.stat-label'); const value = card.querySelector('.stat-number');
  if (label?.textContent.includes('HACKATHON') && value) { value.dataset.count = '3'; value.textContent = '0'; label.textContent = 'FIRST-PLACE WINS'; }
});
const contactPanel = document.querySelector('.contact-panel');
if (contactPanel) {
  const signal = contactPanel.querySelector('.signal-line');
  [['LEETCODE', '<a href="https://leetcode.com/anushka" target="_blank" rel="noreferrer">LEETCODE.COM/ANUSHKA ↗</a>'], ['UNIVERSITY EMAIL', '<a href="mailto:anushka_bala@srmap.edu.in">ANUSHKA_BALA@SRMAP.EDU.IN ↗</a>'], ['PHONE', '<a href="tel:+918294770351">+91 82947 70351 ↗</a>']].forEach(([label, link]) => {
    const row = document.createElement('div'); row.className = 'contact-row'; row.innerHTML = `<span>${label}</span>${link}`; contactPanel.insertBefore(row, signal);
  });
}
document.querySelectorAll('a[href*="linkedin.com"]').forEach((link) => { link.href = 'https://www.linkedin.com/in/anushka-bala-0a7b8b27a/'; });

function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio; canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`; canvas.style.height = `${window.innerHeight}px`; ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(230, Math.floor(window.innerWidth / 5)) }, () => ({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, radius: Math.random() * 1.5 + .3, alpha: Math.random() * .65 + .15, speed: Math.random() * .16 + .025, phase: Math.random() * Math.PI * 2, hue: Math.random() > .82 ? 285 : Math.random() > .5 ? 175 : 220 }));
  meteors = [];
}
function addMeteor() { meteors.push({ x: Math.random() * window.innerWidth, y: -15, length: Math.random() * 75 + 40, speed: Math.random() * 5 + 5, opacity: 1 }); }
function drawStars(time = 0) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    const shimmer = reducedMotion ? 1 : .45 + (Math.sin(time * .0014 + star.phase) + 1) * .275;
    ctx.globalAlpha = star.alpha * shimmer; ctx.fillStyle = `hsl(${star.hue} 100% ${star.radius > 1.2 ? 83 : 76}%)`; ctx.beginPath(); ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2); ctx.fill();
    if (star.radius > 1.35 && shimmer > .83) { ctx.globalAlpha = star.alpha * shimmer * .48; ctx.fillRect(star.x - 4, star.y - .5, 8, 1); ctx.fillRect(star.x - .5, star.y - 4, 1, 8); }
    if (!reducedMotion) { star.y += star.speed; if (star.y > window.innerHeight + 2) { star.y = -2; star.x = Math.random() * window.innerWidth; } }
  }
  if (!reducedMotion && time - lastMeteor > 1900 + Math.random() * 1700) { addMeteor(); lastMeteor = time; }
  meteors = meteors.filter((meteor) => meteor.opacity > 0 && meteor.x < window.innerWidth + 100 && meteor.y < window.innerHeight + 100);
  meteors.forEach((meteor) => {
    const gradient = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.length, meteor.y + meteor.length); gradient.addColorStop(0, `rgba(199, 183, 255, ${meteor.opacity})`); gradient.addColorStop(1, 'rgba(131, 240, 226, 0)');
    ctx.globalAlpha = meteor.opacity; ctx.strokeStyle = gradient; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(meteor.x, meteor.y); ctx.lineTo(meteor.x - meteor.length, meteor.y + meteor.length); ctx.stroke();
    if (!reducedMotion) { meteor.x += meteor.speed; meteor.y += meteor.speed; meteor.opacity -= .009; }
  });
  ctx.globalAlpha = 1; if (!reducedMotion) animationFrame = requestAnimationFrame(drawStars);
}
resizeStars(); drawStars();
window.addEventListener('resize', () => { cancelAnimationFrame(animationFrame); resizeStars(); drawStars(); });

// Pixel sparkle interaction for the game-like feel.
if (!reducedMotion) window.addEventListener('pointerdown', (event) => {
  if (event.target.closest('a, button')) return;
  const burst = document.createElement('span'); burst.className = 'click-burst'; burst.style.left = `${event.clientX}px`; burst.style.top = `${event.clientY}px`; burst.setAttribute('aria-hidden', 'true'); document.body.append(burst); window.setTimeout(() => burst.remove(), 750);
}, { passive: true });

const menuButton = document.querySelector('.menu-toggle'); const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Toggle navigation'); menuButton.textContent = open ? '×' : '☰'; });
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Toggle navigation'); menuButton.textContent = '☰'; }));

const revealTargets = document.querySelectorAll('.section-heading, .about-copy, .stats-grid, .project-card, .timeline-item, .skills-intro, .skill-group, .award-card, .cert-strip, .contact-grid, .night-owl-note');
revealTargets.forEach((element) => element.classList.add('reveal'));
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else revealTargets.forEach((element) => element.classList.add('visible'));

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((button) => button.addEventListener('click', () => {
  filterButtons.forEach((item) => item.classList.toggle('active', item === button)); const filter = button.dataset.filter;
  projectCards.forEach((card) => { card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter); });
}));
const numberObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return; const node = entry.target; const target = Number(node.dataset.count); const decimal = target % 1 !== 0;
  if (reducedMotion) node.textContent = decimal ? target.toFixed(1) : target.toLocaleString();
  else { const start = performance.now(); const update = (now) => { const progress = Math.min((now - start) / 1250, 1); const eased = 1 - Math.pow(1 - progress, 3); const value = target * eased; node.textContent = decimal ? value.toFixed(1) : Math.round(value).toLocaleString(); if (progress < 1) requestAnimationFrame(update); }; requestAnimationFrame(update); }
  observer.unobserve(node);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach((node) => numberObserver.observe(node));
document.querySelector('#year').textContent = new Date().getFullYear();
