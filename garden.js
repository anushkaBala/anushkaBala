// Existing visual enhancements: story-led hero, floral atmosphere, and galaxy orbits.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const addStylesheet = (href) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.append(link);
  };
  addStylesheet('garden.css');
  addStylesheet('story.css');

  const motionStyles = document.createElement('style');
  motionStyles.textContent = `
    .hero-art { position: relative; }
    .particle-stage { position: absolute; inset: 0; z-index: 1; }
    .galaxy-orbit { position: absolute; inset: 0; z-index: 4; pointer-events: none; transform-origin: 50% 50%; animation: galaxy-revolve var(--orbit-time) linear infinite; }
    .galaxy-orbit > * { position: absolute !important; left: 50% !important; top: 50% !important; margin: 0 !important; pointer-events: auto; }
    .galaxy-orbit-portrait { --orbit-radius: clamp(100px, 19vw, 165px); --orbit-time: 19s; }
    .galaxy-orbit-planet { --orbit-radius: clamp(68px, 13vw, 112px); --orbit-time: 14s; animation-direction: reverse; }
    .galaxy-orbit-portrait .profile-orbit { transform: translate(-50%, -50%) translateX(var(--orbit-radius)) !important; transform-origin: center; }
    .galaxy-orbit-planet .planet { transform: translate(-50%, -50%) translateX(var(--orbit-radius)) !important; transform-origin: center; rotate: 0deg; animation: planet-spin 8s linear infinite !important; }
    .profile-orbit img { animation: portrait-axis-spin 5s ease-in-out infinite !important; transform-style: preserve-3d; }
    .planet-sunflower { position: absolute; z-index: 5; left: 50%; top: 50%; width: 58px; height: 58px; transform: translate(-50%,-50%); pointer-events: none; filter: drop-shadow(0 0 8px #ffc857aa); animation: sunflower-sway 4s ease-in-out infinite; }
    .planet-sunflower-petal { position: absolute; left: 50%; top: 50%; width: 13px; height: 23px; margin: -20px 0 0 -6.5px; border-radius: 80% 80% 48% 48%; transform-origin: 50% 20px; background: linear-gradient(180deg,#fff09a,#ffc12e 72%,#ee8d18); box-shadow: inset 0 0 3px #fff9; }
    .planet-sunflower-center { position: absolute; left: 50%; top: 50%; width: 19px; height: 19px; transform: translate(-50%,-50%); border: 2px solid #f5bb48; border-radius: 50%; background: radial-gradient(circle,#754322 0 22%,#432414 25% 35%,#96602c 39% 48%,#4c2b19 53% 100%); box-shadow: 0 0 7px #ffcf61; }
    @keyframes galaxy-revolve { to { rotate: 360deg; } }
    @keyframes planet-spin { to { rotate: 360deg; } }
    @keyframes portrait-axis-spin { 0%, 12% { transform: perspective(600px) rotateY(0deg); } 38% { transform: perspective(600px) rotateY(360deg); } 50%, 100% { transform: perspective(600px) rotateY(0deg); } }
    @keyframes sunflower-sway { 0%,100% { rotate: -5deg; scale: .96; } 50% { rotate: 5deg; scale: 1.04; } }
    @media (max-width: 700px) { .galaxy-orbit-portrait { --orbit-radius: 105px; } .galaxy-orbit-planet { --orbit-radius: 70px; } .planet-sunflower { scale: .82; } }
    @media (prefers-reduced-motion: reduce) { .galaxy-orbit, .galaxy-orbit-planet .planet, .profile-orbit img, .planet-sunflower { animation: none !important; } }
  `;
  document.head.append(motionStyles);

  // Keep the nebula in the center and put the portrait and existing planet on separate circular tracks around it.
  const heroArt = document.querySelector('.hero-art');
  if (heroArt && !heroArt.querySelector('.galaxy-orbit')) {
    const planet = heroArt.querySelector('.planet');
    const portrait = heroArt.querySelector('.profile-orbit');
    if (planet && !planet.querySelector('.planet-sunflower')) {
      const flower = document.createElement('span');
      flower.className = 'planet-sunflower';
      flower.setAttribute('aria-hidden', 'true');
      for (let petal = 0; petal < 12; petal += 1) {
        const part = document.createElement('i');
        part.className = 'planet-sunflower-petal';
        part.style.transform = `rotate(${petal * 30}deg)`;
        flower.append(part);
      }
      const center = document.createElement('b');
      center.className = 'planet-sunflower-center';
      flower.append(center);
      planet.append(flower);
    }
    [
      { element: planet, className: 'galaxy-orbit galaxy-orbit-planet' },
      { element: portrait, className: 'galaxy-orbit galaxy-orbit-portrait' }
    ].forEach(({ element, className }) => {
      if (!element) return;
      element.classList.remove('old-space-art');
      const track = document.createElement('div');
      track.className = className;
      track.setAttribute('aria-hidden', element.matches('.planet') ? 'true' : 'false');
      element.parentNode.insertBefore(track, element);
      track.append(element);
    });
    heroArt.querySelectorAll('.orbit, .satellite, .float-chip, .art-caption').forEach((item) => item.classList.add('old-space-art'));
  }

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

  const contactButton = document.querySelector('.contact-grid .button-primary');
  if (contactButton) {
    contactButton.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=anushkabala22%40gmail.com&su=Let%27s%20talk%20about%20a%20role';
    contactButton.target = '_blank';
    contactButton.rel = 'noopener noreferrer';
    contactButton.setAttribute('aria-label', 'Email Anushka about a job or internship opportunity');
  }
  document.querySelectorAll('.contact-grid a[href^="mailto:"]').forEach((link) => { link.href = 'mailto:anushkabala22@gmail.com'; });
})();
