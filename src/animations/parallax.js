import { prefersReduced, isMobile } from '../utils/dom.js';

let galleryRevealTween = null;

export function getGalleryRevealTween() {
  return galleryRevealTween;
}

export function clearGalleryRevealTween() {
  galleryRevealTween = null;
}

/**
 * Initialize timeline, gallery reveal, numbers block entrance, and deep multi-layer parallax.
 */
export function initParallaxAndReveals() {
  const mobile = isMobile();

  // Lite Scroll Mode for Mobile (<= 768px): zero ScrollTrigger scrub loops!
  // Uses lightweight one-shot IntersectionObserver for instant, buttery-smooth native scrolling.
  if (mobile || prefersReduced) {
    const tlProgress = document.getElementById('timelineProgress');
    if (tlProgress) {
      tlProgress.style.transform = 'translateX(-50%) scaleY(1)';
    }
    const revealTargets = document.querySelectorAll('.tl-item, .gallery-card, .number-block');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.opacity = '1';
            el.style.transform = 'none';
            if (el.classList.contains('tl-item')) el.classList.add('tl-active');
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.08 });
      revealTargets.forEach(el => {
        if (el.classList.contains('tl-item')) el.classList.add('tl-active');
        obs.observe(el);
      });
    } else {
      revealTargets.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
        if (el.classList.contains('tl-item')) el.classList.add('tl-active');
      });
    }
    return;
  }

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Timeline progress & card entrance
  const tlContainer = document.getElementById('timelineContainer');
  const tlProgress = document.getElementById('timelineProgress');
  const tlItems = document.querySelectorAll('.tl-item');

  if (tlContainer && tlProgress) {
    gsap.fromTo(tlProgress,
      { scaleY: 0, xPercent: -50, transformOrigin: 'top center' },
      {
        scaleY: 1,
        xPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: tlContainer,
          start: 'top 70%',
          end: 'bottom 80%',
          scrub: 0.4
        }
      }
    );

    tlItems.forEach((item) => {
      const isLeft = item.classList.contains('tl-left');
      const card = item.querySelector('.tl-card');
      if (card) {
        gsap.fromTo(card,
          { opacity: 0, x: isLeft ? -45 : 45, scale: 0.94 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
              onEnter: () => item.classList.add('tl-active'),
              onLeaveBack: () => item.classList.remove('tl-active')
            }
          }
        );
      }
    });
  }

  // Gallery reveal (runs once to prevent pop on filter switch)
  const galleryGrid = document.querySelector('.gallery-grid');
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  if (galleryGrid && galleryCards.length) {
    galleryRevealTween = gsap.fromTo(galleryCards,
      { opacity: 0, y: 42, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: galleryGrid,
          start: 'top 84%',
          once: true
        }
      }
    );
  }

  // Numbers block stagger
  const numbersSection = document.getElementById('ch-numbers');
  const numberBlocks = document.querySelectorAll('.number-block');
  if (numbersSection && numberBlocks.length) {
    gsap.fromTo(numberBlocks,
      { opacity: 0, y: 40, scale: 0.94 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.14,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: numbersSection,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }

  if (prefersReduced) return;

  // Offscreen 3D WebGL pause for battery & FPS (always enabled on mobile & desktop)
  const heroSection = document.getElementById('ch-hero');
  const heroIframe = document.querySelector('.hero-3d-iframe');
  if (heroSection && heroIframe && 'IntersectionObserver' in window) {
    const heroVisObs = new IntersectionObserver((entries) => {
      const visible = entries[0] ? entries[0].isIntersecting : true;
      try {
        if (heroIframe.contentWindow) {
          heroIframe.contentWindow.postMessage({ heroVisible: visible }, '*');
        }
      } catch (_) {}
    }, { threshold: 0.02 });
    heroVisObs.observe(heroSection);
  }

  // On mobile, skip heavy continuous scrub parallax so touch scrolling runs at full native FPS
  if (mobile) {
    const heroBrand = document.querySelector('.hero-3d-brand');
    const heroScrollBtn = document.getElementById('heroScrollHint');
    gsap.set([heroIframe, heroBrand, heroScrollBtn].filter(Boolean), { clearProps: 'transform,opacity' });
    gsap.set('.carbon-header, #ch-journey .chapter-heading, .gallery-header-row', { clearProps: 'transform,opacity' });
    return;
  }

  // Hero 3D parallax exit (no scale shrink so Hero never appears small on refresh)
  const heroBrand = document.querySelector('.hero-3d-brand');
  const heroScrollBtn = document.getElementById('heroScrollHint');
  if (window.scrollY < 5) {
    gsap.set([heroIframe, heroBrand, heroScrollBtn].filter(Boolean), { clearProps: 'transform,opacity' });
  }
  if (heroSection && heroIframe && !mobile) {
    gsap.fromTo(heroIframe,
      { yPercent: 0, opacity: 1 },
      {
        yPercent: 20,
        opacity: 0.35,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: heroSection, start: 'top top', end: 'bottom top', scrub: 0.45 }
      }
    );
  }
  if (heroSection && (heroBrand || heroScrollBtn)) {
    gsap.fromTo([heroBrand, heroScrollBtn].filter(Boolean),
      { y: 0, opacity: 1 },
      {
        y: -45,
        opacity: 0,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: heroSection, start: 'top top', end: '42% top', scrub: 0.35 }
      }
    );
  }

  // Carbon chapter multi-speed parallax
  const carbonHeader = document.querySelector('.carbon-header');
  if (carbonHeader) {
    gsap.fromTo(carbonHeader,
      { y: mobile ? 30 : 65, opacity: 0.1 },
      {
        y: mobile ? -10 : -24,
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: '#ch-carbon', start: 'top 95%', end: 'top 25%', scrub: 0.5 }
      }
    );
  }
  if (!mobile) {
    const trackingBanner = document.querySelector('.carbon-target-tracking-banner');
    const chartWrap = document.querySelector('.carbon-chart-wrap');
    if (trackingBanner) {
      gsap.fromTo(trackingBanner, { y: 34 }, {
        y: -14, ease: 'none',
        scrollTrigger: { trigger: '#ch-carbon', start: 'top 85%', end: 'bottom 20%', scrub: 0.6 }
      });
    }
    if (chartWrap) {
      gsap.fromTo(chartWrap, { y: 42 }, {
        y: -14, ease: 'none',
        scrollTrigger: { trigger: chartWrap, start: 'top 95%', end: 'bottom 15%', scrub: 0.6 }
      });
    }
  }

  const scopeSwitcher = document.querySelector('.carbon-scope-switcher');
  if (scopeSwitcher) {
    gsap.fromTo(scopeSwitcher,
      { opacity: 0, y: 28, scale: 0.97 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: scopeSwitcher, start: 'top 88%', toggleActions: 'play none none reverse' }
      }
    );
  }
  const tableCards = gsap.utils.toArray('.carbon-table-card');
  if (tableCards.length) {
    gsap.fromTo(tableCards,
      { opacity: 0, y: 40, scale: 0.98 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.14, ease: 'power3.out',
        scrollTrigger: { trigger: '.carbon-tables-wrap', start: 'top 86%', toggleActions: 'play none none reverse' }
      }
    );
  }

  // Scope Implementasi internal image parallax & bridge reveal
  const opsHead = document.querySelector('.sx-ops-head');
  if (opsHead && !mobile) {
    gsap.fromTo(opsHead, { y: 50 }, {
      y: -20, ease: 'none',
      scrollTrigger: { trigger: '#ch-pillars', start: 'top 92%', end: 'top 25%', scrub: 0.5 }
    });
  }
  document.querySelectorAll('.scope-detail-media img').forEach(img => {
    gsap.fromTo(img,
      { yPercent: mobile ? -6 : -14, scale: mobile ? 1.06 : 1.14 },
      {
        yPercent: mobile ? 6 : 14,
        scale: mobile ? 1.02 : 1.04,
        ease: 'none',
        scrollTrigger: { trigger: img.closest('.scope-acc') || img, start: 'top bottom', end: 'bottom top', scrub: 0.55 }
      }
    );
  });

  const opsBridge = document.querySelector('.sx-ops-bridge');
  if (opsBridge) {
    gsap.fromTo(opsBridge,
      { opacity: 0, y: 48, scale: 0.97 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: opsBridge, start: 'top 86%', toggleActions: 'play none none reverse' }
      }
    );
  }

  // Journey & Gallery heading parallax
  const journeyHeading = document.querySelector('#ch-journey .chapter-heading');
  if (journeyHeading) {
    gsap.fromTo(journeyHeading,
      { y: mobile ? 26 : 55, opacity: 0.2 },
      {
        y: mobile ? -8 : -20, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: '#ch-journey', start: 'top 92%', end: 'top 30%', scrub: 0.5 }
      }
    );
  }

  const galleryHeader = document.querySelector('.gallery-header-row');
  if (galleryHeader) {
    gsap.fromTo(galleryHeader,
      { y: mobile ? 24 : 50, opacity: 0.2 },
      {
        y: mobile ? -8 : -18, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: '#ch-gallery', start: 'top 92%', end: 'top 35%', scrub: 0.5 }
      }
    );
  }
  if (!mobile) {
    document.querySelectorAll('.gcard-img-wrap:not(.is-doc) img').forEach(img => {
      gsap.fromTo(img,
        { yPercent: -8, scale: 1.1 },
        {
          yPercent: 8, scale: 1.04, ease: 'none',
          scrollTrigger: { trigger: img.closest('.gallery-card') || img, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        }
      );
    });
  }

  // Numbers ambient glow & closing lift
  const numbersGlow = document.querySelector('.numbers-bg-glow');
  if (numbersGlow) {
    gsap.fromTo(numbersGlow,
      { yPercent: -28, scale: 0.85 },
      {
        yPercent: 28,
        scale: 1.2,
        ease: 'none',
        scrollTrigger: { trigger: '#ch-numbers', start: 'top bottom', end: 'bottom top', scrub: 0.55 }
      }
    );
  }

  const closingHeadline = document.querySelector('.closing-headline');
  const closingSub = document.querySelector('.closing-sub');
  if (closingHeadline) {
    gsap.fromTo([closingHeadline, closingSub].filter(Boolean),
      { opacity: 0, y: 36 },
      {
        opacity: 1, y: 0, duration: 0.9, stagger: 0.14, ease: 'power3.out',
        scrollTrigger: { trigger: '#slide6-closing', start: 'top 80%', toggleActions: 'play none none reverse' }
      }
    );
  }
}
