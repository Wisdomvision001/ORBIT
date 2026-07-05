// ORBIT — interaction layer
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  document.getElementById('year').textContent = new Date().getFullYear();

  /* -------------------------------------------------
     Mobile nav toggle
  ------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    })
  );

  /* -------------------------------------------------
     Hero 3D orbit — mouse parallax
  ------------------------------------------------- */
  const stage = document.getElementById('orbitStage');
  const system = document.getElementById('orbitSystem');

  if (stage && system && !reduceMotion && !isTouch) {
    let targetX = 58, targetY = 0;
    let currentX = 58, currentY = 0;

    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = 58 - py * 18;
      targetY = px * 22;
    });
    stage.addEventListener('mouseleave', () => { targetX = 58; targetY = 0; });

    function animateOrbit() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      system.style.transform = `rotateX(${currentX}deg) rotateZ(${currentY}deg)`;
      requestAnimationFrame(animateOrbit);
    }
    animateOrbit();
  }

  /* -------------------------------------------------
     Tilt cards — services + work grid
  ------------------------------------------------- */
  if (!reduceMotion && !isTouch) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      const max = parseFloat(card.dataset.tiltMax) || 10;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateZ(6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      });
    });
  }

  /* -------------------------------------------------
     Scroll reveal
  ------------------------------------------------- */
  const revealTargets = document.querySelectorAll('.tilt-card, .work-card, .process-list li');
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform += ' translateY(18px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = entry.target.style.transform.replace(' translateY(18px)', '');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach(el => io.observe(el));
  }

  /* -------------------------------------------------
     Nav background intensifies on scroll
  ------------------------------------------------- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 40 ? '0 8px 30px rgba(0,0,0,0.25)' : 'none';
  });
})();
