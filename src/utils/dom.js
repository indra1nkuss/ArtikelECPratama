export const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isMobile = () => window.innerWidth <= 768;

/**
 * Scroll reveal via IntersectionObserver for `.jo-item` elements.
 */
export function initScrollReveal() {
  const journeyItems = document.querySelectorAll('.jo-item');
  if (!journeyItems.length) return;

  const revealObs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        if (delay > 0) {
          setTimeout(() => el.classList.add('in'), delay);
        } else {
          el.classList.add('in');
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  journeyItems.forEach(item => revealObs.observe(item));
}

/**
 * Mouse-following spotlight effect for `.spotlight-card` elements.
 */
export function initSpotlight() {
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });
}
