import { initScrollReveal, initSpotlight } from './utils/dom.js';
import { initScrollEngine } from './core/scrollEngine.js';
import { initNavigation } from './core/navigation.js';
import { initCarbonPerformanceChart } from './features/carbonChart.js';
import { initScopeAccordion } from './features/scopeAccordion.js';
import { initGalleryFilters } from './features/galleryFilter.js';
import { initLightbox } from './features/lightbox.js';
import { initCounters } from './features/counters.js';
import { initHero3dLoader } from './features/hero3dLoader.js';
import { initParallaxAndReveals } from './animations/parallax.js';
import { initSolarisGridBackground } from './animations/solarisGrid.js';
import { initClosingEnergyLogo } from './animations/closingLogo.js';

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('sx-gsap-active');

  // Core scroll & navigation
  initScrollEngine();
  initNavigation();

  // Features
  initHero3dLoader();
  initCarbonPerformanceChart();
  initScopeAccordion();
  initGalleryFilters();
  initLightbox();
  initCounters();

  // Shared UI & animations
  initScrollReveal();
  initSpotlight();
  initParallaxAndReveals();
  initClosingEnergyLogo();
  initSolarisGridBackground();
});
