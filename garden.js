// Atmospheric visuals only: preserve the portfolio copy and content exactly.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'garden.css';
  document.head.append(stylesheet);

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
})();
