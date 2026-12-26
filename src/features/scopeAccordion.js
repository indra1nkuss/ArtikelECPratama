import { SCOPE_DATA } from '../config/scopeData.js';
import { prefersReduced } from '../utils/dom.js';
import { getLenis } from '../core/scrollEngine.js';
import { openCustomFullscreenPhoto } from './lightbox.js';

/**
 * Scroll-driven Implementation Scope accordion & multi-photo thumbnail viewer.
 */
export function initScopeAccordion() {
  const accordion = document.getElementById('scopeAccordion');
  if (!accordion) return;

  const items = Array.from(accordion.querySelectorAll('.scope-acc'));
  if (!items.length) return;
  const lenis = getLenis();

  function openItem(idx, { scroll = false } = {}) {
    items.forEach((item, i) => {
      const isOpen = i === idx;
      item.classList.toggle('is-open', isOpen);
      const head = item.querySelector('.scope-acc-head');
      const panel = item.querySelector('.scope-acc-panel');
      if (head) head.setAttribute('aria-expanded', String(isOpen));
      if (panel) panel.setAttribute('aria-hidden', String(!isOpen));
    });

    if (scroll) {
      const target = items[idx];
      if (lenis) lenis.scrollTo(target, { offset: -120, duration: 0.9 });
      else target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  items.forEach((item, idx) => {
    const head = item.querySelector('.scope-acc-head');
    if (head) {
      head.addEventListener('click', () => openItem(idx, { scroll: !item.classList.contains('is-open') }));
    }
  });

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    if (!prefersReduced) {
      items.forEach((item, idx) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 72%',
          end: 'bottom 28%',
          onEnter: () => openItem(idx),
          onEnterBack: () => openItem(idx)
        });
      });
    }

    gsap.fromTo('.sx-ops-head',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: '.sx-ops-head', start: 'top 82%', toggleActions: 'play none none reverse' }
      }
    );
    gsap.fromTo(items,
      { opacity: 0, y: 26 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: accordion, start: 'top 85%', toggleActions: 'play none none reverse' }
      }
    );
  }

  const activeIndices = { 0: 0, 1: 0, 2: 0 };

  document.querySelectorAll('.scope-detail-media[data-pilar-idx]').forEach(media => {
    media.addEventListener('click', (e) => {
      e.stopPropagation();
      const pIdx = parseInt(media.getAttribute('data-pilar-idx'), 10);
      const photos = SCOPE_DATA[pIdx];
      if (!photos || !photos.length) return;
      openCustomFullscreenPhoto(photos, activeIndices[pIdx] || 0);
    });
  });

  document.querySelectorAll('.scope-thumb-strip[data-pilar-idx]').forEach(strip => {
    const pIdx = parseInt(strip.getAttribute('data-pilar-idx'), 10);
    const thumbs = Array.from(strip.querySelectorAll('.scope-thumb'));
    const mainImg = document.getElementById(`scopeMainImg-${pIdx}`);

    thumbs.forEach((thumb, idx) => {
      thumb.addEventListener('click', (e) => {
        e.stopPropagation();
        thumbs.forEach(t => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
        activeIndices[pIdx] = idx;

        const photos = SCOPE_DATA[pIdx];
        if (photos && photos[idx]) {
          if (mainImg) {
            mainImg.style.opacity = '0.5';
            mainImg.src = photos[idx].img;
            mainImg.onload = () => { mainImg.style.opacity = '1'; };
          }
          openCustomFullscreenPhoto(photos, idx);
        }
      });
    });
  });
}
