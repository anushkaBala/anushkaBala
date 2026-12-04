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

  const motionStyles = document.createElement('style');
  motionStyles.textContent = `
    @keyframes portrait-axis-spin { 0%, 8% { transform: perspective(600px) rotateY(0); } 23% { transform: perspective(600px) rotateY(360deg); } 28%, 100% { transform: perspective(600px) rotateY(0); } }
    @keyframes portrait-to-planet { 0%, 32% { translate: 0 0; scale: 1; } 39% { translate: 90px 70px; scale: .88; } 44% { translate: 135px 105px; scale: .78; } 54% { translate: 150px 92px; scale: .78; } 64% { translate: 135px 78px; scale: .78; } 74% { translate: 120px 92px; scale: .78; } 84% { translate: 135px 105px; scale: .78; } 94%, 100% { translate: 0 0; scale: 1; } }
    @keyframes orbit-axis-y { to { rotate: y 360deg; } }
    @keyframes orbit-axis-z { to { rotate: 360deg; } }
    .profile-orbit { transform-style: preserve-3d; transform-origin: center; will-change: translate; animation: portrait-to-planet 12s cubic-bezier(.45,0,.2,1) infinite; }
    .profile-orbit img { transform-style: preserve-3d; backface-visibility: visible; animation: portrait-axis-spin 12s ease-in-out infinite; }
    .hero-art .planet { transform-style: preserve-3d; animation: orbit-axis-y 20s linear infinite, orbit-axis-z 38s linear infinite; }
    .hero-art .orbit-one { animation: orbit-axis-z 9s linear infinite!important; }
    .hero-art .orbit-two { animation: orbit-axis-z 13s linear infinite reverse!important; }
    .hero-art .orbit-three { animation: orbit-axis-z 18s linear infinite!important; }
    .projects-section::after { animation: orbit-axis-y 32s linear infinite, planet-glow-pulse 5s ease-in-out infinite alternate!important; }
    @keyframes planet-glow-pulse { to { filter: brightness(1.35); box-shadow: 0 -12px 72px #8daeffaa; } }
    @media(max-width:700px) { @keyframes portrait-to-planet { 0%,32% { translate:0 0;scale:1 } 40% { translate:35px 75px;scale:.85 } 58% { translate:48px 92px;scale:.78 } 78% { translate:35px 75px;scale:.85 } 94%,100% { translate:0 0;scale:1 } } }
    @media(prefers-reduced-motion:reduce) { .profile-orbit,.profile-orbit img,.hero-art .planet,.hero-art .orbit-one,.hero-art .orbit-two,.hero-art .orbit-three,.projects-section::after { animation:none!important; } }
  `;
  document.head.append(motionStyles);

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

  // Use browser-based Gmail compose for the role CTA so it works without a local mail app.
  const roleCompose = 'https://mail.google.com/mail/?view=cm&fs=1&to=anushkabala22%40gmail.com&su=Let%27s%20talk%20about%20a%20role';
  const contactButton = document.querySelector('.contact-grid .button-primary');
  if (contactButton) {
    contactButton.href = roleCompose;
    contactButton.target = '_blank';
    contactButton.rel = 'noopener noreferrer';
    contactButton.setAttribute('aria-label', 'Email Anushka about a job or internship opportunity');
  }
  document.querySelectorAll('.contact-grid a[href^="mailto:"]').forEach((link) => {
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
