// ORBIT — interaction layer
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  document.getElementById('year').textContent = new Date().getFullYear();

  /* -------------------------------------------------
     Manual form submission handler
  ------------------------------------------------- */
  const form = document.getElementById('my-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('[data-fs-submit-btn]');
      const successDiv = document.querySelector('[data-fs-success]');
      const nameInput = form.querySelector('input[name="name"]');
      const emailInput = form.querySelector('input[name="email"]');
      const messageInput = form.querySelector('textarea[name="message"]');
      
      if (!nameInput.value || !emailInput.value || !messageInput.value) {
        alert('Please fill in all fields');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      try {
        const formData = new FormData(form);
        const response = await fetch('https://formspree.io/f/mykqlpbw', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          successDiv.style.display = 'block';
          form.reset();
          submitBtn.textContent = 'Send message';
          submitBtn.disabled = false;
          
          setTimeout(() => {
            successDiv.style.display = 'none';
          }, 4000);
        } else {
          alert('Error sending message. Please try again.');
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send message';
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Error sending message. Please try again.');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send message';
      }
    });
  }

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
  
  // Close menu on scroll
  window.addEventListener('scroll', () => {
    if (navLinks.classList.contains('is-open')) {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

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

  /* -------------------------------------------------
     Stars field — interactive animated stars
  ------------------------------------------------- */
  const starsField = document.getElementById('starsField');
  const starCount = 45;
  let starsArray = [];
  let animationId = null;

  // Generate stars
  function createStars() {
    // Clear existing stars
    starsField.innerHTML = '';
    starsArray = [];
    
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = Math.random() * 3 + 's';
      star.style.animationDuration = (2 + Math.random() * 3) + 's';
      
      starsField.appendChild(star);
      
      starsArray.push({
        element: star,
        x: parseFloat(star.style.left),
        y: parseFloat(star.style.top),
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3
      });

      // Click to activate star
      star.addEventListener('click', (e) => {
        e.stopPropagation();
        star.classList.add('active');
        setTimeout(() => {
          star.classList.remove('active');
        }, 600);
      });
    }
  }

  // Animate stars (optimized for performance)
  function animateStars() {
    if (starsArray.length === 0) return;
    
    starsArray.forEach(star => {
      star.x += star.vx;
      star.y += star.vy;

      // Bounce off edges
      if (star.x < 0 || star.x > 100) star.vx *= -1;
      if (star.y < 0 || star.y > 100) star.vy *= -1;

      star.element.style.left = star.x + '%';
      star.element.style.top = star.y + '%';
    });

    animationId = requestAnimationFrame(animateStars);
  }

  function stopStars() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  // Initialize stars based on screen size
  function initStars() {
    const isDesktop = window.innerWidth > 768;
    
    if (isDesktop && !isTouch) {
      starsField.style.display = 'block';
      if (starsArray.length === 0) {
        createStars();
        animateStars();
      }
    } else {
      starsField.style.display = 'none';
      stopStars();
      starsArray = [];
      starsField.innerHTML = '';
    }
  }

  // Initialize on page load
  if (starsField) {
    initStars();
    
    // Handle window resize
    window.addEventListener('resize', initStars);
  }
})();
