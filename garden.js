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
    /* Sunflower petals frame the portrait/planet; no Earth or land graphics. */
    .hero-art .planet{overflow:visible!important;isolation:isolate}
    .planet-sunflower{position:absolute!important;z-index:1000!important;left:50%!important;top:82%!important;width:clamp(112px,16vw,156px)!important;height:clamp(112px,16vw,156px)!important;margin:0!important;transform:translate(-50%,-50%) rotate(180deg)!important;transform-origin:center;pointer-events:none;filter:drop-shadow(0 3px 4px #050713) drop-shadow(0 0 11px #ffd51c);animation:sunflower-shine 1.8s ease-in-out infinite alternate}
    .planet-sunflower-petal{position:absolute;left:50%;top:50%;width:22px;height:53px;margin:-43px 0 0 -11px;border-radius:68% 68% 25% 25%;transform-origin:50% 43px;clip-path:polygon(50% 0,68% 10%,87% 28%,95% 51%,100% 68%,75% 79%,63% 100%,50% 83%,37% 100%,25% 79%,0 68%,5% 51%,13% 28%,32% 10%);background:linear-gradient(90deg,#f6a900 0%,#ffd51a 18%,#fff477 42%,#ffe230 65%,#f7a900 100%);box-shadow:inset 2px 0 4px #fff8,inset -3px 0 5px #ca7900aa,0 0 8px #ffe33a}
    .planet-sunflower-petal::after{content:'';position:absolute;left:50%;top:5%;width:2px;height:82%;transform:translateX(-50%);background:linear-gradient(#fffde0,#fff17a 45%,#e89b00);opacity:.95}
    .planet-sunflower-center{position:absolute!important;left:50%!important;top:50%!important;width:43px!important;height:43px!important;margin:0!important;transform:translate(-50%,-50%)!important;border:2px solid #d5f7ff;border-radius:50%;background:radial-gradient(circle at 38% 32%,#8ce8ff 0 10%,#2679d1 36%,#10256d 76%,#050d31 100%);box-shadow:inset -8px -5px 12px #020c35,0 0 0 2px #ffd533,0 0 13px #bdefff}
    @keyframes galaxy-revolve{to{rotate:360deg}}@keyframes planet-spin{to{rotate:360deg}}
    @keyframes portrait-axis-spin{0%,12%{transform:perspective(600px) rotateY(0)}38%{transform:perspective(600px) rotateY(360deg)}50%,100%{transform:perspective(600px) rotateY(0)}}
    @keyframes sunflower-shine{from{filter:drop-shadow(0 3px 4px #050713) drop-shadow(0 0 8px #ffc800);scale:.98}to{filter:drop-shadow(0 3px 4px #050713) drop-shadow(0 0 22px #fff34a) drop-shadow(0 0 36px #ffc400);scale:1.04}}
    @media(max-width:700px){.galaxy-orbit-portrait{--orbit-radius:105px}.galaxy-orbit-planet{--orbit-radius:70px}.planet-sunflower{width:104px!important;height:104px!important;top:85%!important}.planet-sunflower-center{width:34px!important;height:34px!important}}
    @media(prefers-reduced-motion:reduce){.galaxy-orbit,.galaxy-orbit-planet .planet,.profile-orbit img,.planet-sunflower{animation:none!important}}
  `;
  document.head.append(styles);

  const heroArt = document.querySelector('.hero-art');
  if (heroArt && !heroArt.querySelector('.galaxy-orbit')) {
    const planet = heroArt.querySelector('.planet');
    const portrait = heroArt.querySelector('.profile-orbit');
    if (planet) {
      planet.querySelectorAll('.planet-sunflower-earth,.planet-sunflower-land').forEach((earth) => earth.remove());
      let flower = planet.querySelector('.planet-sunflower');
      if (!flower) {
        flower = document.createElement('span'); flower.className = 'planet-sunflower'; flower.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 18; i += 1) { const petal = document.createElement('i'); petal.className = 'planet-sunflower-petal'; petal.style.transform = `rotate(${i * 20}deg) scale(${i % 2 ? .93 : 1})`; flower.append(petal); }
        const center = document.createElement('span'); center.className = 'planet-sunflower-center'; flower.append(center); planet.append(flower);
      } else if (!flower.querySelector('.planet-sunflower-center')) {
        const center = document.createElement('span'); center.className = 'planet-sunflower-center'; flower.append(center);
      }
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
