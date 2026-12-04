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
    .galaxy-orbit-planet .planet { transform: translate(-50%, -50%) translateX(var(--orbit-radius)) !important; transform-origin: center; animation: planet-spin 8s linear infinite !important; }
    .profile-orbit img { animation: portrait-axis-spin 5s ease-in-out infinite !important; transform-style: preserve-3d; }

    /* Single high-resolution-style icy sunflower, standing on the planet's curved edge. */
    .planet-sunflower { position: absolute; z-index: 8; left: 50%; top: 88%; width: 112px; height: 112px; transform: translate(-50%,-76%) rotate(-8deg); transform-origin: 50% 82%; pointer-events: none; filter: drop-shadow(0 7px 9px #060814cc) drop-shadow(0 0 10px #9decff55); animation: sunflower-bloom 5.5s ease-in-out infinite; }
    .planet-sunflower-petal { position: absolute; left: 50%; top: 50%; width: 20px; height: 43px; margin: -34px 0 0 -10px; border-radius: 75% 75% 20% 20%; transform-origin: 50% 34px; clip-path: polygon(50% 0,74% 8%,91% 28%,85% 55%,100% 68%,76% 81%,64% 100%,50% 82%,36% 100%,24% 81%,0 68%,15% 55%,9% 28%,26% 8%); background: linear-gradient(90deg,#799fc1 0%,#dffaff 18%,#fff3a7 46%,#ffc12c 70%,#f09a15 100%); box-shadow: inset 2px 0 3px #fff, inset -3px 0 4px #67a7c8aa, 0 0 5px #b8efff88; }
    .planet-sunflower-petal::after { content:''; position:absolute; left:50%; top:8%; width:1px; height:75%; transform:translateX(-50%); background:linear-gradient(#fff,#81c5d8 45%,#f4a62d); opacity:.9; }
    .planet-sunflower-center { position: absolute; left: 50%; top: 50%; width: 31px; height: 31px; transform: translate(-50%,-50%); border: 3px solid #d8eff0; border-radius: 50%; background: radial-gradient(circle at 34% 28%,#c9fff8 0 3%,transparent 4%), repeating-radial-gradient(circle,#e6b34d 0 2px,#7b512a 3px 5px,#3f2918 6px 8px); box-shadow: inset -5px -5px 8px #24170f, 0 0 0 2px #6fc0cf55, 0 0 10px #c8faff; }
    .planet-sunflower-stem { position:absolute; z-index:-1; left:50%; bottom:-24px; width:10px; height:58px; transform:translateX(-50%) rotate(2deg); border-radius:70% 20% 60% 30%; background:linear-gradient(90deg,#164b48,#70c9bb 48%,#173d3a); box-shadow:inset -2px 0 3px #092826,0 0 5px #79d7c2aa; }
    .planet-sunflower-leaf { position:absolute; z-index:-1; left:54%; bottom:-4px; width:33px; height:16px; border-radius:100% 12% 100% 12%; transform-origin:left center; background:linear-gradient(135deg,#a5eee1,#4b9588 54%,#1e5751); box-shadow:inset 0 0 3px #d9fff6,0 0 5px #78cbbb55; }
    .planet-sunflower-leaf-a { transform:rotate(-28deg) }.planet-sunflower-leaf-b { left:43%; transform:scaleX(-1) rotate(-25deg) }
    @keyframes galaxy-revolve { to { rotate: 360deg; } }
    @keyframes planet-spin { to { rotate: 360deg; } }
    @keyframes portrait-axis-spin { 0%, 12% { transform: perspective(600px) rotateY(0deg); } 38% { transform: perspective(600px) rotateY(360deg); } 50%, 100% { transform: perspective(600px) rotateY(0deg); } }
    @keyframes sunflower-bloom { 0%,100% { transform: translate(-50%,-76%) rotate(-8deg) scale(.96); } 50% { transform: translate(-50%,-79%) rotate(-4deg) scale(1.04); } }
    @media (max-width: 700px) { .galaxy-orbit-portrait { --orbit-radius: 105px; } .galaxy-orbit-planet { --orbit-radius: 70px; } .planet-sunflower { width:88px; height:88px; } }
    @media (prefers-reduced-motion: reduce) { .galaxy-orbit, .galaxy-orbit-planet .planet, .profile-orbit img, .planet-sunflower { animation: none !important; } }
  `;
  document.head.append(motionStyles);

  const heroArt = document.querySelector('.hero-art');
  if (heroArt && !heroArt.querySelector('.galaxy-orbit')) {
    const planet = heroArt.querySelector('.planet');
    const portrait = heroArt.querySelector('.profile-orbit');
    if (planet) {
      let flower = planet.querySelector('.planet-sunflower');
      if (!flower) {
        flower = document.createElement('span');
        flower.className = 'planet-sunflower';
        flower.setAttribute('aria-hidden', 'true');
        for (let petal = 0; petal < 16; petal += 1) {
          const part = document.createElement('i');
          part.className = 'planet-sunflower-petal';
          part.style.transform = `rotate(${petal * 22.5}deg) scale(${petal % 2 ? .94 : 1})`;
          flower.append(part);
        }
        const center = document.createElement('b');
        center.className = 'planet-sunflower-center';
        flower.append(center);
        const stem = document.createElement('i');
        stem.className = 'planet-sunflower-stem';
        flower.append(stem);
        ['a','b'].forEach((side) => { const leaf=document.createElement('i'); leaf.className=`planet-sunflower-leaf planet-sunflower-leaf-${side}`; flower.append(leaf); });
        planet.append(flower);
      }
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
  backdrop.className = 'garden-backdrop'; backdrop.setAttribute('aria-hidden', 'true');
  const aurora = document.createElement('div'); aurora.className = 'garden-aurora'; backdrop.append(aurora);
  const flowers = [{x:7,y:22,size:74,delay:-1},{x:91,y:34,size:96,delay:-4},{x:18,y:62,size:52,delay:-2},{x:82,y:76,size:68,delay:-6},{x:54,y:92,size:48,delay:-3},{x:97,y:9,size:42,delay:-5},{x:3,y:88,size:40,delay:-7}];
  flowers.forEach((flower,index)=>{const bloom=document.createElement('div');bloom.className=`garden-flower garden-flower-${index%4}`;bloom.style.setProperty('--x',`${flower.x}%`);bloom.style.setProperty('--y',`${flower.y}%`);bloom.style.setProperty('--size',`${flower.size}px`);bloom.style.setProperty('--delay',`${flower.delay}s`);for(let petal=0;petal<12;petal+=1){const part=document.createElement('i');part.style.setProperty('--petal-angle',`${petal*30}deg`);bloom.append(part)}const heart=document.createElement('b');heart.textContent='✦';bloom.append(heart);backdrop.append(bloom)});
  document.body.prepend(backdrop); if(reducedMotion)backdrop.classList.add('garden-still');

  const hero=document.querySelector('.hero-copy');
  if(hero){const eyebrow=hero.querySelector('.eyebrow');if(eyebrow)eyebrow.innerHTML='<span class="status-pulse"></span> AI / SOFTWARE / REAL-WORLD EXPERIMENTS';const heading=hero.querySelector('h1');if(heading)heading.innerHTML='I HAVE A SLIGHT<br />OBSESSION WITH<br /><span class="gradient-text">THE IMPOSSIBLE.</span><span class="cursor">_</span>';const intro=hero.querySelector('.hero-intro');if(intro)intro.innerHTML='Somewhere between a ridiculous idea and a working piece of technology, you’ll find me.<br /><br /><strong>5 global hackathon wins. Government-funded innovation. A brain that refuses to leave interesting problems alone.</strong>';const actions=hero.querySelector('.hero-actions');if(actions)actions.innerHTML='<a class="button button-primary" href="#about">ENTER MY UNIVERSE <span>↗</span></a><a class="button button-quiet" href="#work">THE EXPERIMENTS <span>↓</span></a>';const meta=hero.querySelector('.hero-meta');if(meta)meta.innerHTML='<span><i class="meta-icon">✳</i> 5 GLOBAL HACKATHON WINS</span><span><i class="meta-icon">⌁</i> 8.9 CGPA</span><span><i class="meta-icon">◉</i> BUILT FOR THE REAL WORLD</span>';if(!hero.querySelector('.hero-proof-strip')){const proof=document.createElement('div');proof.className='hero-proof-strip';proof.innerHTML='<span><b>5×</b><small>GLOBAL WINS</small></span><span><b>500+</b><small>TEAMS BEATEN</small></span><span><b>8.9</b><small>CGPA</small></span><span><b>GOVT.</b><small>FUNDED INNOVATION</small></span>';if(actions)actions.after(proof);else hero.append(proof)}}

  const grid=document.querySelector('.project-grid');if(grid&&!document.querySelector('.project-impact-ribbon')){const ribbon=document.createElement('div');ribbon.className='project-impact-ribbon';ribbon.innerHTML='<span class="impact-label">REAL-WORLD EXPERIMENTS</span><span>RAILWAY SAFETY <i>✳</i></span><span>CYBERSECURITY <i>✳</i></span><span>CONSTRUCTION WORKER SAFETY <i>✳</i></span>';grid.before(ribbon)}
  const contactButton=document.querySelector('.contact-grid .button-primary');if(contactButton){contactButton.href='https://mail.google.com/mail/?view=cm&fs=1&to=anushkabala22%40gmail.com&su=Let%27s%20talk%20about%20a%20role';contactButton.target='_blank';contactButton.rel='noopener noreferrer';contactButton.setAttribute('aria-label','Email Anushka about a job or internship opportunity')}document.querySelectorAll('.contact-grid a[href^="mailto:"]').forEach((link)=>{link.href='mailto:anushkabala22@gmail.com'});
})();
