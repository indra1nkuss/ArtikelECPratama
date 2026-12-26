import { GALLERY_ITEMS_DATA } from '../config/galleryData.js';
import { getLenis } from '../core/scrollEngine.js';

let fsItems = [];
let fsCurIdx = 0;
let isZoomed = false;

function getFsElements() {
  return {
    modal: document.getElementById('lightboxModal'),
    fsOverlay: document.getElementById('lbFullscreenOverlay'),
    fsWrapper: document.getElementById('lbFsImgWrapper'),
    fsImg: document.getElementById('lbFsImg'),
    fsTitle: document.getElementById('lbFsTitle'),
    fsCounter: document.getElementById('lbFsCounter'),
    fsPrev: document.getElementById('lbFsPrev'),
    fsNext: document.getElementById('lbFsNext'),
    fsZoomText: document.getElementById('lbFsZoomText'),
    fsDirectBtn: document.getElementById('lbFsDirectBtn')
  };
}

function resetFsZoom() {
  const { fsImg, fsWrapper, fsZoomText } = getFsElements();
  isZoomed = false;
  if (fsImg) fsImg.classList.remove('is-zoomed');
  if (fsWrapper) {
    fsWrapper.classList.remove('is-zoomed-wrapper');
    fsWrapper.scrollTop = 0;
    fsWrapper.scrollLeft = 0;
  }
  if (fsZoomText) fsZoomText.textContent = 'Zoom In';
}

function updateFsPhoto() {
  const { fsImg, fsTitle, fsCounter, fsDirectBtn, fsPrev, fsNext } = getFsElements();
  if (!fsImg || !fsItems[fsCurIdx]) return;
  const cur = fsItems[fsCurIdx];

  fsImg.style.opacity = '0';
  fsImg.src = cur.img;
  fsImg.alt = cur.label;
  fsImg.onload = () => { fsImg.style.opacity = '1'; };

  if (fsTitle) fsTitle.textContent = cur.label;
  if (fsCounter) {
    fsCounter.textContent = `${fsCurIdx + 1} / ${fsItems.length}`;
    fsCounter.style.display = fsItems.length > 1 ? 'inline-block' : 'none';
  }
  if (fsDirectBtn) fsDirectBtn.href = cur.img;
  if (fsPrev) fsPrev.style.display = fsItems.length > 1 ? 'flex' : 'none';
  if (fsNext) fsNext.style.display = fsItems.length > 1 ? 'flex' : 'none';
}

/**
 * Open fullscreen photo viewer for custom photo sets (e.g. Implementation Scope pillars).
 */
export function openCustomFullscreenPhoto(customItems, startIndex = 0) {
  const { fsOverlay, fsImg } = getFsElements();
  if (!fsOverlay || !fsImg || !customItems || !customItems.length) return;
  const lenis = getLenis();
  fsItems = customItems;
  fsCurIdx = Math.max(0, Math.min(startIndex, customItems.length - 1));
  resetFsZoom();
  updateFsPhoto();
  fsOverlay.classList.add('active');
  if (lenis) lenis.stop();
  document.body.style.overflow = 'hidden';
}

/**
 * Multi-site gallery lightbox modal & fullscreen photo viewer.
 */
export function initLightbox() {
  const modal = document.getElementById('lightboxModal');
  const badge = document.getElementById('lightboxBadge');
  const multiTag = document.getElementById('lightboxMultiTag');
  const counter = document.getElementById('lightboxCounter');
  const title = document.getElementById('lightboxTitle');
  const desc = document.getElementById('lightboxDesc');
  const multiGridView = document.getElementById('lbMultiGridView');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  const fsOverlay = document.getElementById('lbFullscreenOverlay');
  const fsWrapper = document.getElementById('lbFsImgWrapper');
  const fsImg = document.getElementById('lbFsImg');
  const fsClose = document.getElementById('lbFsClose');
  const fsPrev = document.getElementById('lbFsPrev');
  const fsNext = document.getElementById('lbFsNext');
  const fsZoomBtn = document.getElementById('lbFsZoomBtn');
  const fsZoomText = document.getElementById('lbFsZoomText');

  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  let currentTopicIdx = 0;

  function openFullscreenPhoto(idx) {
    if (!fsOverlay || !fsImg || fsItems.length === 0) return;
    fsCurIdx = idx;
    resetFsZoom();
    updateFsPhoto();
    fsOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeFullscreenPhoto() {
    const lenis = getLenis();
    resetFsZoom();
    if (fsOverlay) fsOverlay.classList.remove('active');
    if (!modal || !modal.classList.contains('active')) {
      document.body.style.overflow = '';
      if (lenis) lenis.start();
    }
  }

  function toggleFsZoom() {
    if (!fsImg || !fsWrapper) return;
    isZoomed = !isZoomed;
    if (isZoomed) {
      fsImg.classList.add('is-zoomed');
      fsWrapper.classList.add('is-zoomed-wrapper');
      if (fsZoomText) fsZoomText.textContent = 'Fit to Screen';
    } else {
      resetFsZoom();
    }
  }

  function renderTopic(topicIdx) {
    if (topicIdx < 0) topicIdx = GALLERY_ITEMS_DATA.length - 1;
    if (topicIdx >= GALLERY_ITEMS_DATA.length) topicIdx = 0;
    currentTopicIdx = topicIdx;

    const topic = GALLERY_ITEMS_DATA[topicIdx];
    if (!topic) return;

    const items = topic.items && topic.items.length > 0
      ? topic.items
      : [{ site: '', label: topic.title, img: topic.coverImg || '' }];

    fsItems = items.map(it => ({
      img: it.img,
      label: it.label || it.site || topic.title
    }));

    if (badge) {
      badge.innerHTML = topic.badge || 'Certification';
      badge.className = `lightbox-badge ${topic.badgeClass || ''}`;
    }
    if (multiTag) {
      if (topic.categoryBadge) {
        multiTag.innerHTML = topic.categoryBadge;
        multiTag.style.display = 'inline-block';
      } else {
        multiTag.style.display = 'none';
      }
    }
    if (counter) counter.textContent = `${topicIdx + 1} / ${GALLERY_ITEMS_DATA.length}`;
    if (title) title.innerHTML = topic.title;

    if (multiGridView) {
      const count = items.length;
      let gridClass = 'multigrid-single';
      if (count === 2) gridClass = 'multigrid-2';
      else if (count === 3) gridClass = 'multigrid-3';
      else if (count === 4) gridClass = 'multigrid-4';
      else if (count === 5) gridClass = 'multigrid-5';
      else if (count >= 6) gridClass = 'multigrid-6';

      let gridHtml = '';
      items.forEach((it, sIdx) => {
        gridHtml += `
          <div class="lb-grid-card" data-focus-idx="${sIdx}" title="Click to view full screen">
            <div class="lb-grid-card-media">
              <img src="${it.img}" alt="${it.label}" loading="lazy" />
              <div class="lb-grid-card-overlay-hint">
                <span>🔍 Full View</span>
              </div>
            </div>
            <div class="lb-grid-card-footer">
              <span class="lb-grid-site-title">🏢 ${it.label}</span>
              <span class="lb-grid-zoom-hint">&#x1F50D; View Full Screen</span>
            </div>
          </div>
        `;
      });

      multiGridView.className = `lightbox-multigrid-view ${gridClass}`;
      multiGridView.innerHTML = gridHtml;
      multiGridView.style.display = 'grid';

      multiGridView.querySelectorAll('.lb-grid-card').forEach(gCard => {
        gCard.addEventListener('click', (e) => {
          e.stopPropagation();
          openFullscreenPhoto(parseInt(gCard.getAttribute('data-focus-idx'), 10));
        });
      });
    }

    if (desc) {
      let descHtml = '';
      if (topic.summary) descHtml += `<p class="lb-summary">${topic.summary}</p>`;
      if (topic.points && topic.points.length > 0) {
        descHtml += '<div class="lb-points-card">';
        descHtml += '  <div class="lb-points-title">';
        descHtml += '    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>';
        descHtml += '    <span>Key Highlights &amp; Standardization</span>';
        descHtml += '  </div>';
        descHtml += '  <ul class="lb-points-list">';
        topic.points.forEach(pt => { descHtml += `<li>${pt}</li>`; });
        descHtml += '  </ul>';
        descHtml += '</div>';
      }
      desc.innerHTML = descHtml;
    }
  }

  function closeModal() {
    const lenis = getLenis();
    closeFullscreenPhoto();
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  }

  if (fsClose) fsClose.addEventListener('click', (e) => { e.stopPropagation(); closeFullscreenPhoto(); });
  if (fsZoomBtn) fsZoomBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleFsZoom(); });
  if (fsImg) fsImg.addEventListener('click', (e) => { e.stopPropagation(); toggleFsZoom(); });

  if (fsOverlay) {
    fsOverlay.addEventListener('click', (e) => {
      if (e.target === fsOverlay || e.target === fsWrapper) closeFullscreenPhoto();
    });
  }
  if (fsPrev) {
    fsPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      resetFsZoom();
      fsCurIdx = (fsCurIdx - 1 + fsItems.length) % fsItems.length;
      updateFsPhoto();
    });
  }
  if (fsNext) {
    fsNext.addEventListener('click', (e) => {
      e.stopPropagation();
      resetFsZoom();
      fsCurIdx = (fsCurIdx + 1) % fsItems.length;
      updateFsPhoto();
    });
  }

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      const lenis = getLenis();
      renderTopic(index);
      if (modal) modal.classList.add('active');
      if (lenis) lenis.stop();
      document.body.style.overflow = 'hidden';
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); renderTopic(currentTopicIdx - 1); });
  if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); renderTopic(currentTopicIdx + 1); });
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  const jumpBtn = document.getElementById('lbJumpToDesc');
  const scrollIndicator = document.getElementById('lbScrollIndicator');
  const scrollToNarasi = () => { if (desc) desc.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  if (jumpBtn) jumpBtn.addEventListener('click', scrollToNarasi);
  if (scrollIndicator) scrollIndicator.addEventListener('click', scrollToNarasi);

  document.addEventListener('keydown', (e) => {
    const fsActive = fsOverlay && fsOverlay.classList.contains('active');
    const modalActive = modal && modal.classList.contains('active');

    if (fsActive) {
      if (e.key === 'Escape') closeFullscreenPhoto();
      else if (e.key === 'ArrowLeft') {
        resetFsZoom();
        fsCurIdx = (fsCurIdx - 1 + fsItems.length) % fsItems.length;
        updateFsPhoto();
      } else if (e.key === 'ArrowRight') {
        resetFsZoom();
        fsCurIdx = (fsCurIdx + 1) % fsItems.length;
        updateFsPhoto();
      }
    } else if (modalActive) {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') renderTopic(currentTopicIdx - 1);
      else if (e.key === 'ArrowRight') renderTopic(currentTopicIdx + 1);
    }
  });
}
