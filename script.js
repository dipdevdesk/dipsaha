/* Dip Saha portfolio — customise the email and profile details before publishing. */
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Loader
  const preloader = $('#preloader');
  const finishLoading = () => window.setTimeout(() => preloader?.classList.add('done'), 650);
  if (document.readyState === 'complete') finishLoading();
  else window.addEventListener('load', finishLoading, { once: true });
  window.setTimeout(finishLoading, 1800);

  // Animated headline
  const typed = $('#typedWord');
  const words = ['experiences', 'useful ideas', 'small business', 'better websites'];
  let wordIndex = 0, charIndex = words[0].length, deleting = false;
  function typeLoop() {
    if (!typed || reduceMotion) return;
    const word = words[wordIndex];
    if (!deleting) {
      charIndex++;
      typed.textContent = word.slice(0, charIndex);
      if (charIndex >= word.length) { deleting = true; setTimeout(typeLoop, 1400); return; }
    } else {
      charIndex--;
      typed.textContent = word.slice(0, charIndex);
      if (charIndex <= 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; }
    }
    setTimeout(typeLoop, deleting ? 35 : 75);
  }
  if (typed && !reduceMotion) setTimeout(typeLoop, 1500);

  // Scroll reveal, with staggered natural entrances
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('revealed'));

  // Mobile navigation
  const menuToggle = $('#menuToggle'), mainNav = $('#mainNav');
  function closeMenu() {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    mainNav?.classList.remove('open');
    document.body.classList.remove('menu-open');
  }
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    mainNav?.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  });
  $$('#mainNav a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (innerWidth > 680) closeMenu(); });

  // Project filters
  const filterButtons = $$('.filter-btn');
  const projectCards = $$('.project-card');
  const projectCount = $('#projectCount');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(btn => btn.classList.toggle('active', btn === button));
    let visible = 0;
    projectCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });
    if (projectCount) projectCount.textContent = `SHOWING ${String(visible).padStart(2, '0')} PROJECT${visible === 1 ? '' : 'S'}`;
  }));

  // Reading progress bar
  const progressBar = $('#progressBar');
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, amount)}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Gentle magnetic button effect and custom cursor on fine pointers only
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cursorDot = $('.cursor-dot'), cursorRing = $('.cursor-ring');
  if (finePointer && !reduceMotion) {
    [cursorDot, cursorRing].forEach(el => { if (el) el.style.opacity = '1'; });
    let mouseX = innerWidth / 2, mouseY = innerHeight / 2, ringX = mouseX, ringY = mouseY;
    window.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      if (cursorDot) cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    }, { passive: true });
    const animateRing = () => {
      ringX += (mouseX - ringX) * .16; ringY += (mouseY - ringY) * .16;
      if (cursorRing) cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    };
    animateRing();
    $$('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing?.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing?.classList.remove('hovering'));
    });
    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * .07}px, ${dy * .12}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  // Lightweight, low-contrast particle field; pauses when tab is hidden.
  const canvas = $('#particleCanvas');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, particles = [], raf = null;
    const pointer = { x: -1000, y: -1000 };
    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
      width = innerWidth; height = innerHeight;
      canvas.width = width * dpr; canvas.height = height * dpr;
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.floor(width / 19));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
        r: Math.random() * 1.3 + .35
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = width + 10; if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10; if (p.y > height + 10) p.y = -10;
        const dx = p.x - pointer.x, dy = p.y - pointer.y, dist = Math.hypot(dx, dy);
        if (dist < 100 && dist > 0) { p.x += dx / dist * .12; p.y += dy / dist * .12; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(170, 188, 220, .52)'; ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j], dd = Math.hypot(p.x - q.x, p.y - q.y);
          if (dd < 105) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(113, 244, 226, ${.08 * (1 - dd / 105)})`;
            ctx.lineWidth = .6; ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }
    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('mousemove', e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
      else if (!document.hidden && !raf) draw();
    });
    resizeCanvas(); draw();
  }

  // Local clock and year
  const year = $('#year'), localTime = $('#localTime');
  if (year) year.textContent = new Date().getFullYear();
  function updateClock() {
    if (localTime) {
      try {
        localTime.textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()) + ' IST / INDIA';
      } catch { localTime.textContent = 'INDIA / LOCAL TIME'; }
    }
  }
  updateClock(); setInterval(updateClock, 60000);
})();
