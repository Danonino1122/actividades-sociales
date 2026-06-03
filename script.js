/* =========================================================
   Actividades Sociales — animaciones de scroll
   ========================================================= */

(() => {
  'use strict';

  /* --- Reveal on scroll con IntersectionObserver ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(() => entry.target.classList.add('is-visible'), delay);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => io.observe(el));

  /* --- Nav: borde sutil al hacer scroll ------------------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* --- Hilo conector: se dibuja con el scroll ------------ */
  const threadPath = document.getElementById('thread-path');
  const threadSvg  = document.querySelector('.thread');

  if (threadPath && threadSvg) {
    const length = threadPath.getTotalLength();
    threadPath.style.strokeDasharray  = length;
    threadPath.style.strokeDashoffset = length;

    const updateThread = () => {
      const heroHeight = window.innerHeight;
      const scrollable = document.documentElement.scrollHeight - heroHeight - window.innerHeight;
      const scrolled   = Math.max(0, window.scrollY - heroHeight * 0.5);
      const progress   = Math.min(1, scrolled / Math.max(1, scrollable));
      threadPath.style.strokeDashoffset = length * (1 - progress);
    };

    window.addEventListener('scroll', updateThread, { passive: true });
    window.addEventListener('resize', updateThread);
    updateThread();
  }

  /* --- Parallax sutil en hero ----------------------------- */
  const heroTitle = document.querySelector('.hero__title');
  const heroDecor = document.querySelector('.hero__decor');
  const heroSub   = document.querySelector('.hero__sub');

  if (heroTitle) {
    let ticking = false;
    const onHeroScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          heroTitle.style.transform = `translateY(${y * 0.18}px)`;
          if (heroSub)   heroSub.style.transform   = `translateY(${y * 0.10}px)`;
          if (heroDecor) heroDecor.style.transform = `translateY(calc(-50% + ${y * 0.25}px))`;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onHeroScroll, { passive: true });
  }

  /* --- Smooth scroll para anclas del nav ----------------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
})();
