// Hiring-focused portfolio copy and project ordering.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = 'career.css';
  document.head.append(style);

  const hero = document.querySelector('.hero-copy');
  if (hero) {
    const eyebrow = hero.querySelector('.eyebrow');
    if (eyebrow) eyebrow.innerHTML = '<span class="status-pulse"></span> OPEN TO SOFTWARE & AI ROLES <span class="eyebrow-line"></span> LET’S BUILD SOMETHING REAL';
    const heading = hero.querySelector('h1');
    if (heading) heading.innerHTML = 'Curious mind.<br /><span class="gradient-text">Builder’s energy.</span><br />Ready to make<br />an impact<span class="cursor">_</span>';
    const intro = hero.querySelector('.hero-intro');
    if (intro) intro.innerHTML = 'Hi, I’m <strong>Anushka Bala</strong>! I’ve won five global hackathons, earned Central Government funding for my work, and maintained an <span class="accent">8.9 GPA</span> through college. I love AI and technology—and I’ve built systems that take on real-world problems.';
    const actions = hero.querySelector('.hero-actions');
    if (actions) actions.innerHTML = '<a class="button button-primary" href="mailto:anushkabala22@gmail.com?subject=Software%20and%20AI%20role">I’M LOOKING FOR A ROLE <span>↗</span></a><a class="button button-quiet" href="#work">SEE WHAT I’VE BUILT <span>↓</span></a>';
    const meta = hero.querySelector('.hero-meta');
    if (meta) meta.innerHTML = '<span><i class="meta-icon">✳</i> 5× HACKATHON WINNER</span><span><i class="meta-icon">⌁</i> SRM UNIVERSITY AP</span><span><i class="meta-icon">☾</i> COFFEE + CODE, LATE NIGHTS</span>';
  }

  const about = document.querySelector('.about-copy');
  if (about) {
    about.innerHTML = '<p class="large-copy">I love taking an ambitious idea, figuring out how to make it work, and then actually building it.</p><p>I’m Anushka: an AI-obsessed computer science student, five-time global hackathon winner, and hands-on full-stack developer with an 8.9 GPA. I’ve earned Central Government funding for my work and built technology around public safety, security, healthcare, and everyday problems that deserve better solutions.</p><p>But I’m not just a tech person. I communicate, collaborate, lead teams, learn fast, and stay with a problem until the idea becomes something real. I bring equal parts curiosity, engineering grit, and let’s-figure-it-out energy.</p><p class="story-punch">I’m hungry to learn, build, and prove myself. <strong>Give me a chance—and I’ll make sure it’s worth it.</strong></p><a class="text-link" href="mailto:anushkabala22@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20role">LET’S TALK ABOUT YOUR OPEN ROLE <span>↗</span></a>';
  }

  const aboutHeading = document.querySelector('.about-section .section-heading h2');
  if (aboutHeading) aboutHeading.innerHTML = 'Not just ideas.<br /><span class="outline-text">I make them happen.</span>';
  const projectHeading = document.querySelector('.projects-section .section-heading h2');
  if (projectHeading) projectHeading.innerHTML = 'Real problems.<br /><span class="gradient-text">Things I built.</span>';
  const projectEyebrow = document.querySelector('.projects-section .section-heading .eyebrow');
  if (projectEyebrow) projectEyebrow.textContent = 'SELECTED WORK / BUILT WITH PURPOSE';

  const contactHeading = document.querySelector('.contact-grid h2');
  if (contactHeading) contactHeading.innerHTML = 'I’m ready for<br /><span class="gradient-text">my next role.</span>';
  const contactEyebrow = document.querySelector('.contact-grid .eyebrow');
  if (contactEyebrow) contactEyebrow.textContent = 'HIRING? LET’S TALK';
  const contactCopy = document.querySelector('.contact-copy');
  if (contactCopy) contactCopy.textContent = 'Looking for an eager software or AI engineer who can learn fast, work well with people, and turn ideas into shipped products? I’d love to hear from you.';
  const contactButton = document.querySelector('.contact-grid .button-primary');
  if (contactButton) {
    contactButton.href = 'mailto:anushkabala22@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20role';
    contactButton.innerHTML = 'CONTACT ME ABOUT A ROLE <span>↗</span>';
  }
  const signal = document.querySelector('.signal-line');
  if (signal) signal.innerHTML = '<span></span> OPEN TO INTERNSHIPS &amp; FULL-TIME ROLES · INDIA / REMOTE';

  const statCards = [...document.querySelectorAll('.stat-card')];
  statCards.forEach((card) => {
    const label = card.querySelector('.stat-label');
    const value = card.querySelector('.stat-number');
    if (label && value && /HACKATHON|FIRST-PLACE/i.test(label.textContent)) {
      value.dataset.count = '5'; value.textContent = '0'; label.textContent = 'GLOBAL HACKATHON WINS';
    }
  });

  const grid = document.querySelector('.project-grid');
  if (grid) {
    const has = (needle) => [...grid.querySelectorAll('.project-card h3')].some((title) => title.textContent.toLowerCase().includes(needle.toLowerCase()));
    const addProject = ({ title, description, category, url, tags, metric, hue }) => {
      const card = document.createElement('article');
      card.className = 'project-card career-project';
      card.dataset.category = category;
      card.style.setProperty('--project-hue', hue);
      card.innerHTML = `<div class="project-visual career-project-visual"><span class="visual-label">SELECTED PROJECT</span><div class="career-project-orbit" aria-hidden="true"><span>✦</span></div><span class="visual-index">✳</span></div><div class="project-info"><div class="project-topline"><span>AI / FULL-STACK BUILD</span><span class="project-status"><i></i> BUILT</span></div><h3>${title}</h3><p>${description}</p><div class="metric-row"><span class="metric-chip">${metric}</span></div><div class="tag-row">${tags.map((tag) => `<span>${tag}</span>`).join('')}</div><a class="card-link" href="${url}" target="_blank" rel="noreferrer">EXPLORE PROJECT <span>↗</span></a></div>`;
      grid.append(card);
    };
    if (!has('janrakshak')) addProject({ title: 'JanRakshak · Crowd Safety', description: 'Computer-vision crowd monitoring designed to detect dangerous crowd patterns and support faster public-safety response.', category: 'ai impact', url: 'https://github.com/anushkaBala/STAMPEDE-DETECTION', tags: ['PYTHON', 'OPENCV', 'LSTM', 'FASTAPI'], metric: '85% DETECTION ACCURACY', hue: '155' });
    if (!has('phishing')) addProject({ title: 'Phishing Detection Platform', description: 'An AI-powered security platform that analyzes suspicious messages and helps people identify phishing before they click.', category: 'ai engineering', url: 'https://github.com/anushkaBala/PHISHING', tags: ['PYTHON', 'TENSORFLOW', 'NLP', 'SECURITY'], metric: 'AI EMAIL SECURITY', hue: '345' });
    const order = ['S.A.F.E. Rail', 'JanRakshak', 'Social Signal Agent', 'Krishi Jyothi', 'Phishing Detection', 'WebHook-Dehook', 'QueueCTL', 'Quiz Leaderboard', 'Thyroid'];
    const cards = [...grid.querySelectorAll('.project-card')];
    const rank = (card) => {
      const title = card.querySelector('h3')?.textContent.trim().toLowerCase() || '';
      const index = order.findIndex((key) => title.includes(key.toLowerCase()));
      return index < 0 ? order.length : index;
    };
    cards.sort((a, b) => rank(a) - rank(b)).forEach((card) => grid.append(card));
    const count = grid.querySelectorAll('.project-card').length;
    const allFilter = document.querySelector('.filter-button[data-filter="all"]');
    if (allFilter) allFilter.innerHTML = `ALL PROJECTS <span>${String(count).padStart(2, '0')}</span>`;
  }

  // Add staggered entrance only when motion is allowed; text remains readable regardless.
  const revealItems = document.querySelectorAll('.career-project, .project-card, .stat-card, .award-card');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('career-visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    revealItems.forEach((item, index) => { item.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`); observer.observe(item); });
  } else revealItems.forEach((item) => item.classList.add('career-visible'));
})();
