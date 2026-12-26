import { prefersReduced, isMobile } from '../utils/dom.js';

let lenis = null;

/**
 * Initialize Lenis smooth scrolling on desktop only (native hardware-accelerated scroll on touch/mobile).
 */
export function initScrollEngine() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || isMobile();

  if (typeof Lenis !== 'undefined' && !isTouchDevice) {
    lenis = new Lenis({
      duration: prefersReduced ? 0 : 0.7,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: !prefersReduced,
      wheelMultiplier: 1,
      touchMultiplier: 1.5
    });

    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
    }
    if (typeof gsap !== 'undefined') {
      gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    }
  }

  if (typeof ScrollTrigger !== 'undefined') {
    window.addEventListener('load', () => ScrollTrigger.refresh());
    if (document.fonts) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
  }

  return lenis;
}

export function getLenis() {
  return lenis;
}
