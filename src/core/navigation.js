import { CHAPTER_IDS } from '../config/chapters.js';
import { getLenis } from './scrollEngine.js';

function updateActiveChapter(scrollY) {
  const navDots = document.querySelectorAll('.fnav-dot');
  let currentActive = 'ch-hero';

  if (scrollY >= window.innerHeight * 0.45) {
    for (const id of CHAPTER_IDS) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.15) {
          currentActive = id;
          break;
        }
      }
    }
  }

  navDots.forEach(dot => {
    dot.classList.toggle('active', dot.getAttribute('data-target') === currentActive);
  });
}

function scrollToTarget(target, duration = 1.4) {
  const lenis = getLenis();
  if (typeof target === 'number') {
    if (lenis) lenis.scrollTo(target, { duration });
    else window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }
  if (target) {
    if (lenis) lenis.scrollTo(target, { duration, easing: t => 1 - Math.pow(1 - t, 4) });
    else target.scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Initialize scroll progress bar, percentage counter, floating chapter nav, and hero CTA scroll.
 */
export function initNavigation() {
  const counterVal = document.getElementById('sxCounterVal');
  const scrollCounter = document.getElementById('sxScrollCounter');
  const progressBar = document.getElementById('scrollProgress');
  const floatingNav = document.getElementById('floatingNav');
  const lenis = getLenis();

  function onScroll() {
    const scrollY = window.scrollY;
    const totalH = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalH > 0 ? scrollY / totalH : 0;
    const pct = Math.round(progress * 100);

    if (counterVal) counterVal.textContent = String(pct).padStart(2, '0');
    if (scrollCounter) scrollCounter.classList.toggle('visible', scrollY > 180);
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (floatingNav) floatingNav.classList.toggle('visible', scrollY > 180);

    updateActiveChapter(scrollY);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  if (lenis) lenis.on('scroll', onScroll);
  onScroll();

  document.querySelectorAll('.fnav-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const targetId = dot.getAttribute('data-target');
      if (targetId === 'ch-hero') {
        scrollToTarget(0, 1.2);
        return;
      }
      scrollToTarget(document.getElementById(targetId), 1.4);
    });
  });

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => scrollToTarget(0, 1.2));
  }

  const scrollHint = document.getElementById('heroScrollHint');
  if (scrollHint) {
    scrollHint.addEventListener('click', () => {
      scrollToTarget(document.getElementById('ch-carbon'), 1.4);
    });
  }
}
