// Atmospheric visuals plus Anushka's current, story-led portfolio introduction.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'garden.css';
  document.head.append(stylesheet);
  const storyStyles = document.createElement('link');
  storyStyles.rel = 'stylesheet';
  storyStyles.href = 'story.css';
  document.head.append(storyStyles);

  const backdrop = document.createElement('div');
  backdrop.className = 'garden-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  const aurora = document.createElement('div');
  aurora.className = 'garden-aurora';
  backdrop.append(aurora);
  const flowers = [
    { x: 7, y: 22, size: 74, delay: -1 }, { x: 91, y: 34, size: 96, delay: -4 },
    { x: 18, y: 62, size: 52, delay: -2 }, { x: 82, y: 76, size: 68, delay: -6 },
    { x: 54, y: 92, size: 48, delay: -3 }, { x: 97, y: 9, size: 42, delay: -5 },
    { x: 3, y: 88, size: 40, delay: -7 }
  ];
  flowers.forEach((flower, index) => {
    const bloom = document.createElement('div');
    bloom.className = `garden-flower garden-flower-${index % 4}`;
    bloom.style.setProperty('--x', `${flower.x}%`);
    bloom.style.setProperty('--y', `${flower.y}%`);
    bloom.style.setProperty('--size', `${flower.size}px`);
    bloom.style.setProperty('--delay', `${flower.delay}s`);
    for (let petal = 0; petal < 12; petal += 1) {
      const part = document.createElement('i');
      part.style.setProperty('--petal-angle', `${petal * 30}deg`);
      bloom.append(part);
    }
    const heart = document.createElement('b');
    heart.textContent = '✦';
    bloom.append(heart);
    backdrop.append(bloom);
  });
  document.body.prepend(backdrop);
  if (reducedMotion) backdrop.classList.add('garden-still');

  const hero = document.querySelector('.hero-copy');
  if (hero) {
    const eyebrow = hero.querySelector('.eyebrow');
    if (eyebrow) eyebrow.innerHTML = '<span class="status-pulse"></span> AI / SOFTWARE / REAL-WORLD EXPERIMENTS';
    const heading = hero.querySelector('h1');
    if (heading) heading.innerHTML = 'I HAVE A SLIGHT<br />OBSESSION WITH<br /><span class="gradient-text">THE IMPOSSIBLE.</span><span class="cursor">_</span>';
    const intro = hero.querySelector('.hero-intro');
    if (intro) intro.innerHTML = 'Somewhere between a ridiculous idea and a working piece of technology, you’ll find me.<br /><br /><strong>5 global hackathon wins. Government-funded innovation. A brain that refuses to leave interesting problems alone.</strong>';
    const actions = hero.querySelector('.hero-actions');
    if (actions) actions.innerHTML = '<a class="button button-primary" href="#about">ENTER MY UNIVERSE <span>↗</span></a><a class="button button-quiet" href="#work">THE EXPERIMENTS <span>↓</span></a>';
    const meta = hero.querySelector('.hero-meta');
    if (meta) meta.innerHTML = '<span><i class="meta-icon">✳</i> 5 GLOBAL HACKATHON WINS</span><span><i class="meta-icon">⌁</i> 8.9 CGPA</span><span><i class="meta-icon">◉</i> BUILT FOR THE REAL WORLD</span>';
    if (!hero.querySelector('.hero-proof-strip')) {
      const proof = document.createElement('div');
      proof.className = 'hero-proof-strip';
      proof.innerHTML = '<span><b>5×</b><small>GLOBAL WINS</small></span><span><b>500+</b><small>TEAMS BEATEN</small></span><span><b>8.9</b><small>CGPA</small></span><span><b>GOVT.</b><small>FUNDED INNOVATION</small></span>';
      if (actions) actions.after(proof); else hero.append(proof);
    }
  }

  const grid = document.querySelector('.project-grid');
  if (grid && !document.querySelector('.project-impact-ribbon')) {
    const ribbon = document.createElement('div');
    ribbon.className = 'project-impact-ribbon';
    ribbon.innerHTML = '<span class="impact-label">REAL-WORLD EXPERIMENTS</span><span>RAILWAY SAFETY <i>✳</i></span><span>CYBERSECURITY <i>✳</i></span><span>CONSTRUCTION WORKER SAFETY <i>✳</i></span>';
    grid.before(ribbon);
  }

  // Keep the hiring/contact calls-to-action pointed at a working email link.
  const roleEmail = 'mailto:anushkabala22@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20role';
  const contactButton = document.querySelector('.contact-grid .button-primary');
  if (contactButton) {
    contactButton.href = roleEmail;
    contactButton.setAttribute('aria-label', 'Email Anushka about a job or internship opportunity');
  }
  document.querySelectorAll('.contact-panel a[href^="mailto:"]').forEach((link) => {
    link.href = 'mailto:anushkabala22@gmail.com';
  });
  document.querySelectorAll('.hero-actions a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  });
})();
