/* ==========================================================================
   IRON PULSE — Interaction Layer (Vanilla JS)
   1. Sticky navbar background toggle on scroll
   2. Mobile menu open/close
   3. Ambient floating particle system (canvas)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------
     1. NAVBAR SCROLL STATE
     Adds a solid/blurred background once the user scrolls past the
     hero's top padding, keeping the navbar transparent at rest.
  ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const SCROLL_THRESHOLD = 40;

  const handleScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run once on load in case page is refreshed mid-scroll

  /* ------------------------------------------------------------------
     2. MOBILE MENU TOGGLE
  ------------------------------------------------------------------ */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  const closeMenu = () => {
    burgerBtn.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  };

  burgerBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    burgerBtn.classList.toggle('is-open', isOpen);
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close the mobile menu whenever a link inside it is tapped
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  /* ------------------------------------------------------------------
     3. AMBIENT PARTICLE SYSTEM
     Lightweight canvas animation: soft red-tinted dust drifting
     slowly upward, for a premium studio atmosphere. Pauses
     automatically if the user prefers reduced motion.
  ------------------------------------------------------------------ */
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let particles = [];
  let width, height;
  let animationFrameId;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles() {
    // Density scales gently with viewport area, capped for performance
    const count = Math.min(60, Math.floor((width * height) / 28000));
    particles = Array.from({ length: count }, () => spawnParticle());
  }

  function spawnParticle(randomY = true) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      radius: Math.random() * 1.6 + 0.4,
      speedY: Math.random() * 0.35 + 0.08,
      speedX: (Math.random() - 0.5) * 0.15,
      opacity: Math.random() * 0.5 + 0.15,
      hueRed: Math.random() > 0.6 // some particles carry a faint red tint
    };
  }

  function drawParticles() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.hueRed
        ? `rgba(255, 70, 70, ${p.opacity})`
        : `rgba(255, 255, 255, ${p.opacity})`;
      ctx.fill();

      // Drift slowly upward and sideways
      p.y -= p.speedY;
      p.x += p.speedX;

      // Recycle particles that drift off-screen
      if (p.y < -10) {
        Object.assign(p, spawnParticle(false));
      }
    });

    animationFrameId = requestAnimationFrame(drawParticles);
  }

  function initParticles() {
    resizeCanvas();
    createParticles();
    if (!prefersReducedMotion) {
      cancelAnimationFrame(animationFrameId);
      drawParticles();
    } else {
      // Draw a single static frame for reduced-motion users
      drawParticles.__static = true;
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.hueRed
          ? `rgba(255, 70, 70, ${p.opacity})`
          : `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
      });
    }
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initParticles, 200); // debounce for performance
  });

  initParticles();
})();
/* ==========================================================================
   ABOUT SECTION — Scroll Reveal Animations (Vanilla JS)
   Uses IntersectionObserver to trigger smooth reveal transitions
   (defined in CSS via the [data-reveal] attribute) as the section
   enters the viewport. Runs once per element for performance.
   ========================================================================== */

(() => {
  'use strict';

  const revealEls = document.querySelectorAll('[data-reveal]');

  if (!revealEls.length) return;

  // Fallback: if IntersectionObserver isn't supported, show everything instantly
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // animate once, then stop observing
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();



/* ==========================================================================
   PROGRAMS SECTION — Scroll Reveal Animations (Vanilla JS)
   Uses IntersectionObserver to trigger smooth reveal transitions
   (defined in CSS via the [data-reveal] attribute) as cards enter
   the viewport. Runs once per element for performance.
   ========================================================================== */

(() => {
  'use strict';

  const revealEls = document.querySelectorAll('.programs [data-reveal]');

  if (!revealEls.length) return;

  // Fallback: if IntersectionObserver isn't supported, show everything instantly
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // animate once, then stop observing
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();



/* ==========================================================================
   TRAINERS SECTION — Scroll Reveal Animations (Vanilla JS)
   Uses IntersectionObserver to trigger smooth reveal transitions
   (defined in CSS via the [data-reveal] attribute) as cards enter
   the viewport. Runs once per element for performance.
   ========================================================================== */

(() => {
  'use strict';

  const revealEls = document.querySelectorAll('.trainers [data-reveal]');

  if (!revealEls.length) return;

  // Fallback: if IntersectionObserver isn't supported, show everything instantly
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // animate once, then stop observing
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();


/* ==========================================================================
   PRICING SECTION — Scroll Reveal Animations (Vanilla JS)
   Uses IntersectionObserver to trigger smooth reveal transitions
   (defined in CSS via the [data-reveal] attribute) as cards enter
   the viewport. Runs once per element for performance.
   ========================================================================== */

(() => {
  'use strict';

  const revealEls = document.querySelectorAll('.pricing [data-reveal]');

  if (!revealEls.length) return;

  // Fallback: if IntersectionObserver isn't supported, show everything instantly
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // animate once, then stop observing
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();





/* ==========================================================================
   TESTIMONIALS SECTION — Scroll Reveal Animations (Vanilla JS)
   Uses IntersectionObserver to trigger smooth reveal transitions
   (defined in CSS via the [data-reveal] attribute) as cards enter
   the viewport. Runs once per element for performance.
   ========================================================================== */

(() => {
  'use strict';

  const revealEls = document.querySelectorAll('.testimonials [data-reveal]');

  if (!revealEls.length) return;

  // Fallback: if IntersectionObserver isn't supported, show everything instantly
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target); // animate once, then stop observing
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();







/* ==========================================================================
   STATISTICS SECTION — Scroll Reveal + Count-Up Animation (Vanilla JS)
   Cards fade up via IntersectionObserver (shared [data-reveal] pattern),
   and each number counts up from 0 to its target the moment the section
   first enters the viewport. Counters run once for performance.
   ========================================================================== */

(() => {
  'use strict';

  const statsSection = document.getElementById('stats');
  if (!statsSection) return;

  const revealEls = statsSection.querySelectorAll('[data-reveal]');
  const counterEls = statsSection.querySelectorAll('.stat-card__count');

  const COUNT_DURATION = 2000; // ms

  /**
   * Animates a single counter element from 0 to its data-target value
   * using requestAnimationFrame with an ease-out curve for a premium feel.
   */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / COUNT_DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.floor(eased * target);

      el.textContent = current.toLocaleString('en-US');

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target.toLocaleString('en-US');
      }
    }

    requestAnimationFrame(tick);
  }

  // Fallback: no IntersectionObserver support → reveal + count immediately
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    counterEls.forEach((el) => animateCounter(el));
    return;
  }

  // Reveal-on-scroll observer (fade-up), same pattern as other sections
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // Count-up observer — triggers once when the whole stats section is visible
  let hasCounted = false;
  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasCounted) {
          hasCounted = true;
          counterEls.forEach((el) => animateCounter(el));
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  counterObserver.observe(statsSection);
})();




/* ==========================================================================
   BMI CALCULATOR SECTION — Logic + Scroll Reveal (Vanilla JS)
   Validates inputs, computes BMI, classifies the result into one of
   four categories, animates a color-coded result card into view, and
   positions a marker along a visual scale to show where the value falls.
   ========================================================================== */

(() => {
  'use strict';

  const section     = document.getElementById('bmi-calculator');
  if (!section) return;

  const form        = document.getElementById('bmiForm');
  const heightInput = document.getElementById('bmiHeight');
  const weightInput = document.getElementById('bmiWeight');
  const resetBtn    = document.getElementById('bmiReset');
  const errorEl     = document.getElementById('bmiError');
  const resultEl    = document.getElementById('bmiResult');
  const valueEl     = document.getElementById('bmiValue');
  const categoryEl  = document.getElementById('bmiCategory');
  const markerEl    = document.getElementById('bmiMarker');
  const noteEl      = document.getElementById('bmiNote');

  /* ------------------------------------------------------------------
     BMI category definitions: label, brand color, marker position (%)
     on the scale, and a short informational note.
  ------------------------------------------------------------------ */
  const CATEGORIES = [
    {
      key: 'under',
      label: 'Underweight',
      color: '#3aa0ff',
      max: 18.5,
      note: 'Consider speaking with a coach about a structured plan to build healthy mass.'
    },
    {
      key: 'normal',
      label: 'Normal Weight',
      color: '#3ddc6f',
      max: 25,
      note: 'Great range — keep training consistently to maintain your results.'
    },
    {
      key: 'over',
      label: 'Overweight',
      color: '#ffb238',
      max: 30,
      note: 'A combined strength and cardio program can help you move toward your goal range.'
    },
    {
      key: 'obese',
      label: 'Obese',
      color: '#ff3b3b',
      max: Infinity,
      note: 'Our coaches can build a safe, progressive plan tailored to your starting point.'
    }
  ];

  function getCategory(bmi) {
    return CATEGORIES.find((c) => bmi < c.max) || CATEGORIES[CATEGORIES.length - 1];
  }

  /**
   * Maps a BMI value to a 0–100% position along the visual scale.
   * The scale is clamped between 15 (far left) and 40 (far right)
   * so the marker stays readable across realistic BMI ranges.
   */
  function bmiToScalePercent(bmi) {
    const MIN = 15;
    const MAX = 40;
    const clamped = Math.min(Math.max(bmi, MIN), MAX);
    return ((clamped - MIN) / (MAX - MIN)) * 100;
  }

  function showError(message) {
    errorEl.textContent = message;
  }

  function clearError() {
    errorEl.textContent = '';
  }

  function calculateBMI(event) {
    event.preventDefault();
    clearError();

    const heightCm = parseFloat(heightInput.value);
    const weightKg = parseFloat(weightInput.value);

    // Basic validation — realistic human ranges
    if (!heightCm || !weightKg) {
      showError('Please enter both your height and weight.');
      return;
    }
    if (heightCm < 50 || heightCm > 260) {
      showError('Please enter a valid height between 50–260 cm.');
      return;
    }
    if (weightKg < 20 || weightKg > 300) {
      showError('Please enter a valid weight between 20–300 kg.');
      return;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const category = getCategory(bmi);

    // Populate result card
    valueEl.textContent = bmi.toFixed(1);
    categoryEl.textContent = category.label;
    noteEl.textContent = category.note;
    markerEl.style.left = `${bmiToScalePercent(bmi)}%`;

    // Apply category color to the result card via CSS variable
    resultEl.style.setProperty('--result-color', category.color);

    // Reveal the result with a smooth fade/expand transition
    resultEl.classList.add('is-visible');
  }

  function resetCalculator() {
    form.reset();
    clearError();
    resultEl.classList.remove('is-visible');
  }

  form.addEventListener('submit', calculateBMI);
  resetBtn.addEventListener('click', resetCalculator);

  /* ------------------------------------------------------------------
     Scroll reveal for the section header and calculator card,
     matching the fade-up pattern used across the site.
  ------------------------------------------------------------------ */
  const revealEls = section.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
})();






/* ==========================================================================
   CONTACT SECTION — Form Validation + Scroll Reveal (Vanilla JS)
   Validates required fields client-side, shows inline field errors and
   a top-level success/error status banner, and prevents any real page
   submission or reload. No data is sent to a server.
   ========================================================================== */

(() => {
  'use strict';

  const section    = document.getElementById('contact');
  if (!section) return;

  const form       = document.getElementById('contactForm');
  const statusBox  = document.getElementById('formStatus');

  const fields = {
    cfName:    { test: (v) => v.trim().length >= 2, message: 'Please enter your full name.' },
    cfEmail:   { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), message: 'Please enter a valid email address.' },
    cfPhone:   { test: (v) => /^[+\d][\d\s-]{6,}$/.test(v.trim()), message: 'Please enter a valid phone number.' },
    cfSubject: { test: (v) => v.trim().length >= 3, message: 'Please enter a subject.' },
    cfMessage: { test: (v) => v.trim().length >= 10, message: 'Message should be at least 10 characters.' }
  };

  /**
   * Validates a single field, toggling its invalid state and inline
   * error message. Returns true if the field passes validation.
   */
  function validateField(id) {
    const input = document.getElementById(id);
    const errorEl = form.querySelector(`[data-error-for="${id}"]`);
    const rule = fields[id];
    const isValid = rule.test(input.value);

    input.classList.toggle('is-invalid', !isValid);
    errorEl.textContent = isValid ? '' : rule.message;

    return isValid;
  }

  function showStatus(type, message) {
    statusBox.textContent = message;
    statusBox.className = `contact-form__status contact-form__status--${type} is-visible`;
  }

  function hideStatus() {
    statusBox.className = 'contact-form__status';
    statusBox.textContent = '';
  }

  // Live validation as the user types/leaves a field
  Object.keys(fields).forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener('blur', () => validateField(id));
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) validateField(id);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // never reload or hit a server

    hideStatus();

    const results = Object.keys(fields).map((id) => validateField(id));
    const allValid = results.every(Boolean);

    if (!allValid) {
      showStatus('error', 'Please correct the highlighted fields and try again.');
      return;
    }

    // Simulate a successful send (no backend involved)
    showStatus('success', "Thank you! Your message has been received — we'll get back to you shortly.");
    form.reset();

    // Clear any lingering invalid states after reset
    Object.keys(fields).forEach((id) => {
      document.getElementById(id).classList.remove('is-invalid');
      form.querySelector(`[data-error-for="${id}"]`).textContent = '';
    });
  });

  /* ------------------------------------------------------------------
     Scroll reveal, matching the pattern used across the site.
  ------------------------------------------------------------------ */
  const revealEls = section.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
})();







/* ==========================================================================
   FOOTER — Scroll Reveal + Back-to-Top (Vanilla JS)
   Fades footer columns in as they enter the viewport, and shows/hides
   a floating back-to-top button based on scroll position.
   ========================================================================== */

(() => {
  'use strict';

  const footer   = document.querySelector('.footer');
  if (!footer) return;

  /* ------------------------------------------------------------------
     1. SCROLL REVEAL
  ------------------------------------------------------------------ */
  const revealEls = footer.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
     2. BACK-TO-TOP BUTTON
  ------------------------------------------------------------------ */
  const toTopBtn = document.getElementById('toTopBtn');
  const SHOW_AFTER = 480;

  const toggleButton = () => {
    toTopBtn.classList.toggle('is-visible', window.scrollY > SHOW_AFTER);
  };

  window.addEventListener('scroll', toggleButton, { passive: true });
  toggleButton();

  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();





/* ==========================================================================
   PREMIUM LOADING SCREEN — Iron Pulse
   Paste at the end of your main JS file, or in a <script> tag right
   before </body> (must run after the loader HTML exists in the DOM).
   Locks page scroll while active, animates a progress fill, and
   fades the loader out smoothly once the page has fully loaded.
   ========================================================================== */

(() => {
  'use strict';

  const loader   = document.getElementById('ironPulseLoader');
  const barFill  = document.getElementById('loaderBarFill');
  if (!loader) return;

  const MIN_DISPLAY_TIME = 1200; // ms — ensures the loader is never a flash
  const startTime = performance.now();

  // Lock scrolling until loading finishes
  document.body.classList.add('loader-active');

  /* ------------------------------------------------------------------
     Animate the progress bar toward ~90% while waiting for the real
     window "load" event, then snap to 100% right before hiding.
  ------------------------------------------------------------------ */
  let progress = 0;
  const progressTimer = setInterval(() => {
    progress += Math.random() * 8;
    if (progress > 90) progress = 90;
    barFill.style.width = `${progress}%`;
  }, 180);

  function hideLoader() {
    clearInterval(progressTimer);
    barFill.style.width = '100%';

    const elapsed = performance.now() - startTime;
    const remaining = Math.max(MIN_DISPLAY_TIME - elapsed, 0);

    setTimeout(() => {
      loader.classList.add('is-hidden');
      document.body.classList.remove('loader-active');

      // Remove from DOM after the fade-out transition completes
      loader.addEventListener('transitionend', () => {
        loader.remove();
      }, { once: true });
    }, remaining + 200); // small buffer so the 100% fill is visible
  }

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader);
  }
})();





/* ==========================================================================
   SMOOTH SCROLLING SYSTEM — Iron Pulse
   Paste at the end of your main JS file, or in a <script> tag right
   before </body>, after all section/navbar HTML already exists.
   1. Custom-eased smooth scroll for every internal anchor link
      (navbar links, mobile menu links, and any other href="#...").
   2. Active nav-link highlighting synced to the section in view.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. CUSTOM SMOOTH SCROLL (ease-in-out cubic) FOR ALL ANCHOR LINKS
  ------------------------------------------------------------------ */
  function getNavOffset() {
    const navbar = document.getElementById('navbar');
    return navbar ? navbar.getBoundingClientRect().height : 0;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function smoothScrollTo(targetY, duration = 800) {
    const startY = window.scrollY;
    const distance = targetY - startY;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  function handleAnchorClick(event) {
    const link = event.currentTarget;
    const href = link.getAttribute('href');

    // Only intercept same-page hash links (e.g. "#about"), ignore bare "#"
    if (!href || href === '#' || !href.startsWith('#')) return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();

    const targetY = target.getBoundingClientRect().top + window.scrollY - getNavOffset();

    if (prefersReducedMotion) {
      window.scrollTo(0, targetY);
    } else {
      smoothScrollTo(Math.max(targetY, 0));
    }

    // Close the mobile menu if it's open (safe no-op if elements don't exist)
    const mobileMenu = document.getElementById('mobileMenu');
    const burgerBtn = document.getElementById('burgerBtn');
    if (mobileMenu && mobileMenu.classList.contains('is-open')) {
      mobileMenu.classList.remove('is-open');
      burgerBtn && burgerBtn.classList.remove('is-open');
      burgerBtn && burgerBtn.setAttribute('aria-expanded', 'false');
    }

    // Keep the URL hash in sync without an extra native jump
    history.pushState(null, '', href);
  }

  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link) => link.addEventListener('click', handleAnchorClick));

  /* ------------------------------------------------------------------
     2. ACTIVE NAV-LINK HIGHLIGHTING VIA INTERSECTION OBSERVER
  ------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link, .mobile-menu__link');
  if (!navLinks.length) return;

  // Build a map of section id -> its corresponding nav link(s)
  const linkMap = new Map();
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const id = href.slice(1);
      if (!linkMap.has(id)) linkMap.set(id, []);
      linkMap.get(id).push(link);
    }
  });

  const sections = Array.from(linkMap.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length) return;

  function setActiveLink(activeId) {
    navLinks.forEach((link) => link.classList.remove('is-active'));
    const activeLinks = linkMap.get(activeId);
    if (activeLinks) {
      activeLinks.forEach((link) => link.classList.add('is-active'));
    }
  }

  if (!('IntersectionObserver' in window)) return;

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      // Pick the entry closest to the top of the viewport among visible ones
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length === 0) return;

      const topMost = visible.reduce((closest, entry) =>
        entry.boundingClientRect.top < closest.boundingClientRect.top ? entry : closest
      );

      setActiveLink(topMost.target.id);
    },
    {
      // Treat a section as "active" once it occupies the upper-middle
      // portion of the viewport, accounting for the fixed navbar.
      rootMargin: `-${getNavOffset() + 20}px 0px -60% 0px`,
      threshold: 0
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
})();



/* ==========================================================================
   SCROLL PROGRESS BAR — Iron Pulse
   Paste at the end of your main JS file, or in a <script> tag right
   before </body>. Updates the bar's width to reflect how far the user
   has scrolled through the page, using requestAnimationFrame for
   smooth, jank-free updates.
   ========================================================================== */

(() => {
  'use strict';

  const fillEl = document.getElementById('scrollProgressFill');
  const barEl  = document.getElementById('scrollProgress');
  if (!fillEl || !barEl) return;

  let ticking = false;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    fillEl.style.width = `${progress}%`;
    barEl.setAttribute('aria-valuenow', Math.round(progress));

    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);

  updateProgress(); // set initial state on load
})();





/* ==========================================================================
   PREMIUM SCROLL REVEAL SYSTEM — Iron Pulse
   Paste at the end of your main JS file, or in a <script> tag right
   before </body>, after all section HTML already exists in the DOM.
   Uses IntersectionObserver only, triggers each element once, and
   staggers direct children for [data-sr="stagger"] / "stagger-scale"
   containers (Programs, Trainers, Pricing grids).
   ========================================================================== */

(() => {
  'use strict';

  const STAGGER_STEP_MS = 120; // delay between each card in a stagger group

  const srElements = document.querySelectorAll('[data-sr]');
  if (!srElements.length) return;

  // Fallback: no IntersectionObserver support → reveal everything instantly
  if (!('IntersectionObserver' in window)) {
    srElements.forEach((el) => el.classList.add('sr-in-view'));
    return;
  }

  /**
   * Applies a staggered transition-delay to the direct children of a
   * stagger container, then reveals the container (CSS handles the
   * actual opacity/transform change via the .sr-in-view class).
   */
  function revealStaggerGroup(container) {
    const children = Array.from(container.children);
    children.forEach((child, index) => {
      child.style.transitionDelay = `${index * STAGGER_STEP_MS}ms`;
    });
    container.classList.add('sr-in-view');
  }

  function revealElement(el) {
    const mode = el.getAttribute('data-sr');
    if (mode === 'stagger' || mode === 'stagger-scale') {
      revealStaggerGroup(el);
    } else {
      el.classList.add('sr-in-view');
    }
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          obs.unobserve(entry.target); // animate once only
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  srElements.forEach((el) => observer.observe(el));
})();



/* ==========================================================================
   GSAP HERO ANIMATION — Iron Pulse
   Paste at the end of your main JS file, or in a new <script> tag
   placed AFTER the GSAP CDN <script> tag and AFTER your existing
   script.js, so it runs once the hero markup already exists in the DOM.
   Replaces the CSS keyframe hero intro with a single GSAP timeline for
   tighter, more premium sequencing. All other site behavior (navbar
   scroll state, mobile menu, particles, floating loops, etc.) is
   untouched.
   ========================================================================== */

(() => {
  'use strict';

  if (typeof gsap === 'undefined') return;

  const navbar        = document.getElementById('navbar');
  const eyebrow        = document.querySelector('.hero__eyebrow');
  const headingLines    = document.querySelectorAll('.hero__heading-line');
  const subheading      = document.querySelector('.hero__subheading');
  const actions         = document.querySelector('.hero__actions');
  const stats           = document.querySelector('.hero__stats');
  const dumbbellWrap    = document.querySelector('.dumbbell-wrap');
  const floatingBadges  = document.querySelectorAll('.floating-badge');
  const scrollCue       = document.querySelector('.scroll-cue');

  // Set GPU-friendly starting states before animating in
  gsap.set([navbar, eyebrow, subheading, actions, stats, scrollCue], { opacity: 0 });
  gsap.set(navbar, { y: -14 });
  gsap.set(eyebrow, { y: 16 });
  gsap.set(subheading, { y: 22 });
  gsap.set(actions, { y: 22 });
  gsap.set(stats, { y: 22 });
  gsap.set(scrollCue, { y: 12 });
  gsap.set(headingLines, { opacity: 0, x: -60 });
  gsap.set(dumbbellWrap, { opacity: 0, scale: 0.82 });
  gsap.set(floatingBadges, { opacity: 0, y: 22 });

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' }
  });

  tl.to(navbar, { opacity: 1, y: 0, duration: 0.9, delay: 0.15 })
    .to(eyebrow, { opacity: 1, y: 0, duration: 0.7 }, 0.5)
    .to(headingLines, {
      opacity: 1,
      x: 0,
      duration: 0.9,
      stagger: 0.14,
      ease: 'expo.out'
    }, 0.68)
    .to(subheading, { opacity: 1, y: 0, duration: 0.8 }, 0.98)
    .to(actions, { opacity: 1, y: 0, duration: 0.8 }, 1.15)
    .to(stats, { opacity: 1, y: 0, duration: 0.8 }, 1.35)
    .to(dumbbellWrap, {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: 'expo.out'
    }, 0.75)
    .to(floatingBadges, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.12
    }, 1.55)
    .to(scrollCue, { opacity: 1, y: 0, duration: 0.7 }, 1.9);
})();










/* ==========================================================================
   NAVBAR — Sliding Pill Indicator (Vanilla JS)
   Paste at the end of your main script file, after your existing
   navbar scroll-state code. Moves the .navbar__indicator pill behind
   whichever nav link is hovered, and rests it under the active link
   (set by your existing smooth-scroll active-link system) otherwise.
   ========================================================================== */

(() => {
  'use strict';

  const linksContainer = document.querySelector('.navbar__links');
  const indicator = document.getElementById('navIndicator');
  if (!linksContainer || !indicator) return;

  const navLinks = () => Array.from(linksContainer.querySelectorAll('.nav-link'));

  function moveIndicatorTo(link) {
    if (!link) {
      indicator.classList.remove('is-active');
      return;
    }
    const containerRect = linksContainer.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translateX(${linkRect.left - containerRect.left - 6}px)`;
    indicator.classList.add('is-active');
  }

  function restToActiveLink() {
    const active = linksContainer.querySelector('.nav-link.is-active');
    moveIndicatorTo(active);
  }

  navLinks().forEach((link) => {
    link.addEventListener('mouseenter', () => moveIndicatorTo(link));
  });

  linksContainer.addEventListener('mouseleave', restToActiveLink);

  // Keep the pill correctly positioned if the active link changes
  // (driven by your existing IntersectionObserver active-link system)
  // or if the window resizes.
  const observer = new MutationObserver(restToActiveLink);
  navLinks().forEach((link) => {
    observer.observe(link, { attributes: true, attributeFilter: ['class'] });
  });

  window.addEventListener('resize', restToActiveLink);
  window.addEventListener('load', restToActiveLink);
})();






