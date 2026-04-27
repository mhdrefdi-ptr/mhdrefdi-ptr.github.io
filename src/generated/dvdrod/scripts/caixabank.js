/* ---- THEME ---- */
  const html  = document.documentElement;
  const tBtn  = document.getElementById('themeBtn');
  const tIcon = document.getElementById('tIcon');
  const tLbl  = document.getElementById('tLabel');
  let dark = (localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  tIcon.textContent  = dark ? '◐' : '◑';
  tLabel.textContent = dark ? 'Light' : 'Dark';
  tBtn.addEventListener('click', () => {
    dark = !dark;
    html.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    tIcon.textContent = dark ? '◐' : '◑';
    tLbl.textContent  = dark ? 'Light' : 'Dark';
  });

  /* ---- CURSOR — desktop/mouse only ---- */
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursorEl = document.getElementById('cursor');
    document.addEventListener('mousemove', e => {
      cursorEl.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    });
    document.addEventListener('mouseleave', () => cursorEl.style.opacity = '0');
    document.addEventListener('mouseenter', () => cursorEl.style.opacity = '1');
    document.querySelectorAll('a,button,.cs-finding,.cs-result-card').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('is-hovering'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('is-hovering'));
    });
  }

  /* ---- PRELOADER ---- */
  const preloader = document.getElementById('preloader');
  const plBar     = document.getElementById('plBar');
  const plSpan    = document.querySelector('.pl-name span');
  gsap.to(plSpan, { y:0, duration:.7, ease:'power3.out', delay:.1 });
  window.addEventListener('load', () => {
    setTimeout(() => { plBar.style.width = '100%'; }, 150);
    setTimeout(() => {
      gsap.to(preloader, { yPercent:-100, duration:.85, ease:'power3.inOut',
        onComplete: () => { preloader.style.display='none'; initAnim(); }
      });
    }, 1200);
  });

  /* ---- ANIMATIONS ---- */
  gsap.registerPlugin(ScrollTrigger);
  function initAnim() {
    // Hero title lines
    gsap.to('.cs-title .tl span', { y:0, duration:1, stagger:.1, ease:'power3.out', delay:.05 });
    gsap.to('.cs-breadcrumb span', { y:0, duration:.75, ease:'power3.out', delay:.4 });
    gsap.to('.cs-meta-strip', { opacity:1, y:0, duration:.7, ease:'power2.out', delay:.6 });
    gsap.to('.scroll-hint', { opacity:1, duration:.5, delay:1.1 });

    // Scroll-triggered
    gsap.utils.toArray('.cs-section-title').forEach(el => {
      gsap.fromTo(el, { opacity:0, y:28 }, { opacity:1, y:0, duration:.75, ease:'power2.out',
        scrollTrigger: { trigger:el, start:'top 88%' } });
    });
    gsap.utils.toArray('.cs-section-body p').forEach((el,i) => {
      gsap.fromTo(el, { opacity:0, y:18 }, { opacity:1, y:0, duration:.6, delay:i*.06, ease:'power2.out',
        scrollTrigger: { trigger:el, start:'top 90%' } });
    });
    gsap.utils.toArray('.cs-finding, .cs-step, .cs-result-card').forEach((el,i) => {
      gsap.fromTo(el, { opacity:0, y:24 }, { opacity:1, y:0, duration:.6, delay:i*.07, ease:'power2.out',
        scrollTrigger: { trigger:el, start:'top 90%' } });
    });
    gsap.utils.toArray('.cs-visual').forEach(el => {
      gsap.to(el, { opacity:1, y:0, duration:.8, ease:'power2.out',
        scrollTrigger: { trigger:el, start:'top 85%' } });
    });
    gsap.utils.toArray('.cs-metric-val').forEach(el => {
      gsap.fromTo(el, { opacity:0, y:16 }, { opacity:1, y:0, duration:.7, ease:'power2.out',
        scrollTrigger: { trigger:el, start:'top 88%' } });
    });
    gsap.utils.toArray('.cs-quote').forEach(el => {
      gsap.fromTo(el, { opacity:0, x:-20 }, { opacity:1, x:0, duration:.7, ease:'power2.out',
        scrollTrigger: { trigger:el, start:'top 88%' } });
    });
  }

  /* ---- NAV SCROLL ---- */
  const navEl = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    navEl.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive:true });
