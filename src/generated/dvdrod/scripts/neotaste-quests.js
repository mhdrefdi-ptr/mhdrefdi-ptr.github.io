const html=document.documentElement,tBtn=document.getElementById('themeBtn'),tIcon=document.getElementById('tIcon'),tLbl=document.getElementById('tLabel');
  let dark=(localStorage.getItem('theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark';
  tIcon.textContent=dark?'◐':'◑';tLbl.textContent=dark?'Light':'Dark';
  tBtn.addEventListener('click',()=>{dark=!dark;html.setAttribute('data-theme',dark?'dark':'light');localStorage.setItem('theme',dark?'dark':'light');tIcon.textContent=dark?'◐':'◑';tLbl.textContent=dark?'Light':'Dark';});
  if(window.matchMedia('(pointer: fine)').matches){
    const cursorEl=document.getElementById('cursor');
    document.addEventListener('mousemove',e=>{cursorEl.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;cursorEl.style.opacity='1';});
    document.addEventListener('mouseleave',()=>cursorEl.style.opacity='0');
    document.addEventListener('mouseenter',()=>cursorEl.style.opacity='1');
    document.querySelectorAll('a,button,.cs-result-card').forEach(el=>{
      el.addEventListener('mouseenter',()=>document.body.classList.add('is-hovering'));
      el.addEventListener('mouseleave',()=>document.body.classList.remove('is-hovering'));
    });
  }
  const preloader=document.getElementById('preloader'),plTop=document.getElementById('plTop'),plBot=document.getElementById('plBot');
  window.addEventListener('load',()=>{
    setTimeout(()=>{
      gsap.to(plTop,{yPercent:-100,duration:.5,ease:'power3.inOut'});
      gsap.to(plBot,{yPercent:100,duration:.5,ease:'power3.inOut',onComplete:()=>{preloader.style.display='none';initAnim();}});
    },80);
  });
  gsap.registerPlugin(ScrollTrigger);
  function initAnim(){
    // both .cs-visual and .cs-meta-strip use gsap.set() — preloader covers the page on load
    gsap.set('.cs-meta-strip',{opacity:0,y:20});
    gsap.set('.cs-visual',{opacity:0,y:24});

    // Skip scroll animations for users who prefer reduced motion
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      document.querySelectorAll('.cs-visual').forEach(el=>{el.style.opacity='1';el.style.transform='none';});
      return;
    }

    gsap.to('.cs-title .tl span',{y:0,duration:1,stagger:.1,ease:'power3.out',delay:.05});
    gsap.to('.cs-meta-strip',{opacity:1,y:0,duration:.7,ease:'power2.out',delay:.6});
    gsap.to('.scroll-hint',{opacity:1,duration:.5,delay:1.1});
    const st=(el,start,extra={})=>({trigger:el,start,...extra});
    gsap.utils.toArray('.cs-section-title').forEach(el=>{gsap.fromTo(el,{opacity:0,y:28},{opacity:1,y:0,duration:.75,ease:'power2.out',scrollTrigger:st(el,'top 95%')});});
    gsap.utils.toArray('.cs-section-label').forEach(el=>{gsap.fromTo(el,{opacity:0,y:12},{opacity:1,y:0,duration:.5,ease:'power2.out',scrollTrigger:st(el,'top 95%')});});
    gsap.utils.toArray('.cs-sublabel').forEach(el=>{gsap.fromTo(el,{opacity:0,y:12},{opacity:1,y:0,duration:.5,ease:'power2.out',scrollTrigger:st(el,'top 95%')});});
    gsap.utils.toArray('.cs-section-body p').forEach(el=>{gsap.fromTo(el,{opacity:0,y:18},{opacity:1,y:0,duration:.6,ease:'power2.out',scrollTrigger:st(el,'top 92%')});});
    gsap.utils.toArray('.cs-finding,.cs-step,.cs-result-card,.cs-quest-card').forEach(el=>{gsap.fromTo(el,{opacity:0,y:24},{opacity:1,y:0,duration:.6,ease:'power2.out',scrollTrigger:st(el,'top 92%')});});
    gsap.utils.toArray('.cs-anim').forEach(el=>{gsap.fromTo(el,{opacity:0,y:24},{opacity:1,y:0,duration:.7,ease:'power2.out',scrollTrigger:st(el,'top 88%')});});
    gsap.utils.toArray('.cs-visual').forEach(el=>{gsap.to(el,{opacity:1,y:0,duration:.8,ease:'power2.out',scrollTrigger:st(el,'top 90%')});});
    gsap.utils.toArray('.cs-metric-val').forEach(el=>{gsap.fromTo(el,{opacity:0,y:16},{opacity:1,y:0,duration:.7,ease:'power2.out',scrollTrigger:st(el,'top 92%')});});
    gsap.utils.toArray('.cs-metric-label').forEach(el=>{gsap.fromTo(el,{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:'power2.out',scrollTrigger:st(el,'top 95%')});});
    gsap.utils.toArray('.cs-quote').forEach(el=>{gsap.fromTo(el,{opacity:0,x:-20},{opacity:1,x:0,duration:.7,ease:'power2.out',scrollTrigger:st(el,'top 92%')});});
    const summEl=document.querySelector('.cs-summary');if(summEl)gsap.fromTo(summEl,{opacity:0,y:24},{opacity:1,y:0,duration:.7,ease:'power2.out',scrollTrigger:st(summEl,'top 88%')});
    // Refresh once early, then again after all images are fully loaded
    setTimeout(()=>ScrollTrigger.refresh(),400);
    window.addEventListener('load',()=>ScrollTrigger.refresh());
  }
  const navEl=document.getElementById('nav');
  let navScrolled=false;
  window.addEventListener('scroll',()=>{const s=window.scrollY>60;if(s===navScrolled)return;navScrolled=s;navEl.classList.toggle('scrolled',s);},{passive:true});
