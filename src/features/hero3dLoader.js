import { isMobile } from '../utils/dom.js';

/**
 * Progressive 3D Hero Loader:
 * - Desktop (> 768px): eagerly loads inline 3D factory iframe as before.
 * - Mobile (<= 768px): keeps page 100% WebGL-free on initial load (zero lag),
 *   loading the 3D scene fullscreen on-demand when user taps "Launch 3D Factory"
 *   and unloading it cleanly on close to free mobile RAM/GPU.
 */
export function initHero3dLoader() {
  const inlineIframe = document.querySelector('.hero-3d-iframe');
  const launchBtn = document.getElementById('launch3dBtn');
  const mobileExploreBtn = document.getElementById('mobileExploreBtn');
  const modal = document.getElementById('hero3dModal');
  const modalIframe = document.getElementById('hero3dModalIframe');
  const closeBtn = document.getElementById('close3dModalBtn');
  const sceneUrl = (inlineIframe && inlineIframe.getAttribute('data-src')) || 'pabrik-3d-v6.html?v=4.1.0';

  if (!isMobile()) {
    if (inlineIframe && !inlineIframe.getAttribute('src')) {
      inlineIframe.setAttribute('src', sceneUrl);
    }
    return;
  }

  // Mobile: ensure inline iframe never consumes memory/GPU
  if (inlineIframe) {
    inlineIframe.removeAttribute('src');
  }

  const openModal = () => {
    if (!modal || !modalIframe) return;
    modalIframe.setAttribute('src', sceneUrl);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal || !modalIframe) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    // Unload WebGL context immediately to free mobile GPU/RAM
    modalIframe.setAttribute('src', 'about:blank');
    document.body.style.overflow = '';
  };

  if (launchBtn) launchBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (mobileExploreBtn) {
    mobileExploreBtn.addEventListener('click', () => {
      const target = document.getElementById('ch-carbon');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}
