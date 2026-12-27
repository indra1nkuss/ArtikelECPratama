import { prefersReduced, isMobile } from '../utils/dom.js';

/**
 * Integrates standalone `emisi-web-v2.html` inside `#ch-carbon`:
 * - Auto-resizes iframe height seamlessly via `postMessage({ emisiTinggi })` (no double scrollbar).
 * - Forwards scroll offset to iframe via `postMessage({ emisiGulir })` on desktop for parallax layers.
 */
export function initEmisiEmbed() {
  const section = document.getElementById('ch-carbon');
  const iframe = document.getElementById('emisiIframe');
  if (!section || !iframe) return;

  let refreshTimer = null;
  let lastHeight = 0;

  const applyHeight = (h) => {
    const nextH = Math.max(640, Math.ceil(h));
    if (Math.abs(nextH - lastHeight) > 2) {
      lastHeight = nextH;
      iframe.style.height = `${nextH}px`;
      if (typeof ScrollTrigger !== 'undefined') {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
      }
    }
  };

  window.addEventListener('message', (e) => {
    if (e.source !== iframe.contentWindow || !e.data) return;
    if (typeof e.data.emisiTinggi === 'number' && e.data.emisiTinggi > 0) {
      applyHeight(e.data.emisiTinggi);
    }
  });

  // Same-origin load fallback to guarantee full height so tables are never clipped
  iframe.addEventListener('load', () => {
    try {
      const doc = iframe.contentDocument;
      if (doc) {
        const main = doc.querySelector('main');
        const h = main ? Math.max(main.scrollHeight, main.offsetHeight) + 96 : doc.documentElement.scrollHeight;
        if (h > 0) applyHeight(h);
      }
    } catch (_) {}
  });

  // Forward scroll position for desktop parallax inside the embedded chart
  if (prefersReduced || isMobile()) return;

  let ticking = false;
  const sendScroll = () => {
    ticking = false;
    try {
      if (!iframe.contentWindow) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      const offset = Math.max(0, Math.round(window.scrollY - section.offsetTop));
      iframe.contentWindow.postMessage({ emisiGulir: offset }, '*');
    } catch (_) {}
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(sendScroll);
    }
  }, { passive: true });
}
