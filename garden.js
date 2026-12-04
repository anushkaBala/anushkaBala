// Atmospheric visuals plus the story-led hero, orbiting planet/portrait, and sunflower.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ['garden.css', 'story.css'].forEach((href) => {
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; document.head.append(link);
  });

  const styles = document.createElement('style');
  styles.textContent = `
    .hero-art{position:relative}.particle-stage{position:absolute;inset:0;z-index:1}
    .galaxy-orbit{position:absolute;inset:0;z-index:4;pointer-events:none;transform-origin:50% 50%;animation:galaxy-revolve var(--orbit-time) linear infinite}
    .galaxy-orbit>*{position:absolute!important;left:50%!important;top:50%!important;margin:0!important;pointer-events:auto}
    .galaxy-orbit-portrait{--orbit-radius:clamp(100px,19vw,165px);--orbit-time:19s}
    .galaxy-orbit-planet{--orbit-radius:clamp(68px,13vw,112px);--orbit-time:14s;animation-direction:reverse}
    .galaxy-orbit-portrait .profile-orbit{transform:translate(-50%,-50%) translateX(var(--orbit-radius))!important;transform-origin:center}
    .galaxy-orbit-planet .planet{transform:translate(-50%,-50%) translateX(var(--orbit-radius))!important;transform-origin:center;animation:planet-spin 8s linear infinite!important}
    .profile-orbit img{animation:portrait-axis-spin 5s ease-in-out infinite!important;transform-style:preserve-3d}
    /* A bright, animated yellow sunflower, flipped upside down on the planet rim. */
    .planet-sunflower{position:absolute;z-index:8;left:50%;top:89%;width:112px;height:112px;transform:translate(-50%,-76%) rotate(180deg);transform-origin:50% 82%;pointer-events:none;filter:drop-shadow(0 5px 8px #000b) drop-shadow(0 0 14px #ffe75c);animation:sunflower-shine 2.2s ease-in-out infinite alternate}
    .planet-sunflower-petal{position:absolute;left:50%;top:50%;width:20px;height:43px;margin:-34px 0 0 -10px;border-radius:75% 75% 20% 20%;transform-origin:50% 34px;clip-path:polygon(50% 0,74% 8%,91% 28%,85% 55%,100% 68%,76% 81%,64% 100%,50% 82%,36% 100%,24% 81%,0 68%,15% 55%,9% 28%,26% 8%);background:linear-gradient(90deg,#ffb900 0%,#fff45c 22%,#fffbb0 43%,#ffd51a 66%,#ffab00 100%);box-shadow:inset 2px 0 4px #fff9,inset -3px 0 4px #e58b00aa,0 0 9px #ffe75c}
    .planet-sunflower-petal::after{content:'';position:absolute;left:50%;top:6%;width:2px;height:80%;transform:translateX(-50%);background:linear-gradient(#fffde0,#fff081 48%,#efa700);opacity:.95}
    .planet-sunflower-center{position:absolute;left:50%;top:50%;width:31px;height:31px;transform:translate(-50%,-50%);border:3px solid #fff18a;border-radius:50%;background:repeating-radial-gradient(circle,#eeb943 0 2px,#7b512a 3px 5px,#3f2918 6px 8px);box-shadow:inset -5px -5px 8px #24170f,0 0 0 2px #ffd846,0 0 16px #fff15e}
    .planet-sunflower-stem{position:absolute;z-index:-1;left:50%;bottom:-24px;width:10px;height:58px;transform:translateX(-50%) rotate(2deg);border-radius:70% 20% 60% 30%;background:linear-gradient(90deg,#164b28,#81d853 48%,#24502b);box-shadow:inset -2px 0 3px #092826,0 0 7px #b5ff69}
    .planet-sunflower-leaf{position:absolute;z-index:-1;left:54%;bottom:-4px;width:33px;height:16px;border-radius:100% 12% 100% 12%;transform-origin:left center;background:linear-gradient(135deg,#d0ff72,#65c940 54%,#286c29);box-shadow:inset 0 0 3px #edffb4,0 0 7px #b5ff69}
    .planet-sunflower-leaf-a{transform:rotate(-28deg)}.planet-sunflower-leaf-b{left:43%;transform:scaleX(-1) rotate(-25deg)}
    @keyframes galaxy-revolve{to{rotate:360deg}}@keyframes planet-spin{to{rotate:360deg}}
    @keyframes portrait-axis-spin{0%,12%{transform:perspective(600px) rotateY(0)}38%{transform:perspective(600px) rotateY(360deg)}50%,100%{transform:perspective(600px) rotateY(0)}}
    @keyframes sunflower-shine{from{filter:drop-shadow(0 5px 8px #000b) drop-shadow(0 0 8px #ffd900);scale:.98}to{filter:drop-shadow(0 5px 8px #000b) drop-shadow(0 0 24px #fff34a) drop-shadow(0 0 38px #ffc800);scale:1.04}}
    @media(max-width:700px){.galaxy-orbit-portrait{--orbit-radius:105px}.galaxy-orbit-planet{--orbit-radius:70px}.planet-sunflower{width:88px;height:88px}}
    @media(prefers-reduced-motion:reduce){.galaxy-orbit,.galaxy-orbit-planet .planet,.profile-orbit img,.planet-sunflower{animation:none!important}}
  `;
  document.head.append(styles);

  const heroArt = document.querySelector('.hero-art');
  if (heroArt && !heroArt.querySelector('.galaxy-orbit')) {
    const planet = heroArt.querySelector('.planet');
    const portrait = heroArt.querySelector('.profile-orbit');
    if (planet && !planet.querySelector('.planet-sunflower')) {
      const flower = document.createElement('span'); flower.className = 'planet-sunflower'; flower.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 16; i += 1) { const petal = document.createElement('i'); petal.className = 'planet-sunflower-petal'; petal.style.transform = `rotate(${i * 22.5}deg) scale(${i % 2 ? .94 : 1})`; flower.append(petal); }
      const center = document.createElement('b'); center.className = 'planet-sunflower-center'; flower.append(center);
      const stem = document.createElement('i'); stem.className = 'planet-sunflower-stem'; flower.append(stem);
      ['a','b'].forEach((side) => { const leaf = document.createElement('i'); leaf.className = `planet-sunflower-leaf planet-sunflower-leaf-${side}`; flower.append(leaf); });
      planet.append(flower);
    }
    [{element:planet,className:'galaxy-orbit galaxy-orbit-planet'},{element:portrait,className:'galaxy-orbit galaxy-orbit-portrait'}].forEach(({element,className}) => {
      if (!element) return;
      element.classList.remove('old-space-art');
      const track = document.createElement('div'); track.className = className;
      track.setAttribute('aria-hidden', element.matches('.planet') ? 'true' : 'false');
      element.parentNode.insertBefore(track, element); track.append(element);
    });
    heroArt.querySelectorAll('.orbit,.satellite,.float-chip,.art-caption').forEach((item) => item.classList.add('old-space-art'));
  }

  const backdrop = document.createElement('div'); backdrop.className = 'garden-backdrop'; backdrop.setAttribute('aria-hidden', 'true');
  const aurora = document.createElement('div'); aurora.className = 'garden-aurora'; backdrop.append(aurora);
  const flowers = [{x:7,y:22,size:74,delay:-1},{x:91,y:34,size:96,delay:-4},{x:18,y:62,size:52,delay:-2},{x:82,y:76,size:68,delay:-6},{x:54,y:92,size:48,delay:-3},{x:97,y:9,size:42,delay:-5},{x:3,y:88,size:40,delay:-7}];
  flowers.forEach((f,i)=>{const bloom=document.createElement('div');bloom.className=`garden-flower garden-flower-${i%4}`;bloom.style.setProperty('--x',`${f.x}%`);bloom.style.setProperty('--y',`${f.y}%`);bloom.style.setProperty('--size',`${f.size}px`);bloom.style.setProperty('--delay',`${f.delay}s`);for(let n=0;n<12;n+=1){const p=document.createElement('i');p.style.setProperty('--petal-angle',`${n*30}deg`);bloom.append(p)}const heart=document.createElement('b');heart.textContent='✦';bloom.append(heart);backdrop.append(bloom)});
  document.body.prepend(backdrop); if(reducedMotion)backdrop.classList.add('garden-still');

  const hero=document.querySelector('.hero-copy');
  if(hero){const eyebrow=hero.querySelector('.eyebrow');if(eyebrow)eyebrow.innerHTML='<span class="status-pulse"></span> AI / SOFTWARE / REAL-WORLD EXPERIMENTS';const heading=hero.querySelector('h1');if(heading)heading.innerHTML='I HAVE A SLIGHT<br />OBSESSION WITH<br /><span class="gradient-text">THE IMPOSSIBLE.</span><span class="cursor">_</span>';const intro=hero.querySelector('.hero-intro');if(intro)intro.innerHTML='Somewhere between a ridiculous idea and a working piece of technology, you’ll find me.<br /><br /><strong>5 global hackathon wins. Government-funded innovation. A brain that refuses to leave interesting problems alone.</strong>';const actions=hero.querySelector('.hero-actions');if(actions)actions.innerHTML='<a class="button button-primary" href="#about">ENTER MY UNIVERSE <span>↗</span></a><a class="button button-quiet" href="#work">THE EXPERIMENTS <span>↓</span></a>';const meta=hero.querySelector('.hero-meta');if(meta)meta.innerHTML='<span><i class="meta-icon">✳</i> 5 GLOBAL HACKATHON WINS</span><span><i class="meta-icon">⌁</i> 8.9 CGPA</span><span><i class="meta-icon">◉</i> BUILT FOR THE REAL WORLD</span>';if(!hero.querySelector('.hero-proof-strip')){const proof=document.createElement('div');proof.className='hero-proof-strip';proof.innerHTML='<span><b>5×</b><small>GLOBAL WINS</small></span><span><b>500+</b><small>TEAMS BEATEN</small></span><span><b>8.9</b><small>CGPA</small></span><span><b>GOVT.</b><small>FUNDED INNOVATION</small></span>';if(actions)actions.after(proof);else hero.append(proof)}}
  const grid=document.querySelector('.project-grid');if(grid&&!document.querySelector('.project-impact-ribbon')){const ribbon=document.createElement('div');ribbon.className='project-impact-ribbon';ribbon.innerHTML='<span class="impact-label">REAL-WORLD EXPERIMENTS</span><span>RAILWAY SAFETY <i>✳</i></span><span>CYBERSECURITY <i>✳</i></span><span>CONSTRUCTION WORKER SAFETY <i>✳</i></span>';grid.before(ribbon)}
  const contact=document.querySelector('.contact-grid .button-primary');if(contact){contact.href='https://mail.google.com/mail/?view=cm&fs=1&to=anushkabala22%40gmail.com&su=Let%27s%20talk%20about%20a%20role';contact.target='_blank';contact.rel='noopener noreferrer'}
})();
