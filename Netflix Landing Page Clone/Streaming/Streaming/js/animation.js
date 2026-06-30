/* =====================================================
   VELVET — animation.js
   Orchestrates the curtain-reveal load sequence and
   scroll-triggered reveals for static (non-rail) sections.
   ===================================================== */
'use strict';

(function () {

  function runCurtainReveal() {
    const overlay = document.getElementById('curtainOverlay');
    if (!overlay) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      overlay.remove();
      return;
    }

    // Small delay so the page has painted before the curtain parts
    requestAnimationFrame(() => {
      overlay.classList.add('opening');
    });

    overlay.addEventListener('animationend', (e) => {
      if (e.target === overlay.querySelector('.curtain-left')) {
        overlay.remove();
      }
    });

    // Safety fallback in case animationend doesn't fire (e.g. old browsers)
    setTimeout(() => {
      if (overlay && overlay.parentNode) overlay.remove();
    }, 2600);
  }

  function tagStaticSectionsForReveal() {
    const selectors = [
      '.genre-card',
      '.plan-card',
      '.velvet-accordion .accordion-item',
      '.newsletter-box',
      '.rail-header'
    ];
    const nodes = document.querySelectorAll(selectors.join(','));
    nodes.forEach(n => n.classList.add('reveal-on-scroll'));
    return nodes;
  }

  function initStaticReveals() {
    const nodes = tagStaticSectionsForReveal();
    // Wait a tick for window.VELVET (set in app.js) to exist
    const tryObserve = () => {
      if (window.VELVET && window.VELVET.observeReveals) {
        window.VELVET.observeReveals(nodes);
      } else {
        setTimeout(tryObserve, 60);
      }
    };
    tryObserve();
  }

  function initHeroParallax() {
    const heroBg = document.getElementById('heroBg');
    const hero = document.querySelector('.hero');
    if (!heroBg || !hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    function update() {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
        const offset = window.scrollY * 0.25;
        heroBg.style.transform = `translateY(${offset}px)`;
      }
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    runCurtainReveal();
    initStaticReveals();
    initHeroParallax();
  });

})();
