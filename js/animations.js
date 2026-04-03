/* ===================================================
   IVY'S KITCHEN — ANIMATIONS JS
   Scroll reveals · animated counters · hero parallax
   =================================================== */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    if (reducedMotion) {
      // Skip animation — just make everything visible
      revealEls.forEach(el => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach(el => revealObserver.observe(el));
    }
  }

  /* ---- Animated counters ---- */
  const counters = document.querySelectorAll('[data-count]');

  function animateCounter(el) {
    const target   = parseFloat(el.dataset.count);
    const suffix   = el.dataset.suffix  || '';
    const prefix   = el.dataset.prefix  || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
    const duration = 1800;
    const start    = performance.now();

    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value    = target * easeOut(progress);
      el.textContent = prefix + value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if (counters.length) {
    if (reducedMotion) {
      counters.forEach(el => {
        const target   = parseFloat(el.dataset.count);
        const suffix   = el.dataset.suffix  || '';
        const prefix   = el.dataset.prefix  || '';
        const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
        el.textContent = prefix + target.toFixed(decimals) + suffix;
      });
    } else {
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach(el => counterObserver.observe(el));
    }
  }

  /* ---- Hero parallax ---- */
  const heroBg = document.querySelector('.hero__bg');

  if (heroBg && !reducedMotion) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          // Only apply while hero is in view
          if (scrollY < window.innerHeight * 1.5) {
            heroBg.style.transform = `translateY(${scrollY * 0.28}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
})();
