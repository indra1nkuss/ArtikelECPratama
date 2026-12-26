import { CARBON_DATA } from '../config/carbonData.js';
import { prefersReduced } from '../utils/dom.js';
import { animateKpiCounter } from '../utils/formatters.js';

/**
 * Interactive Carbon Performance Chart, KPI strip, SVG trajectory, and table highlight sync.
 */
export function initCarbonPerformanceChart() {
  const section = document.getElementById('ch-carbon');
  if (!section) return;

  const scopeBtns = section.querySelectorAll('.cscope-btn');
  const kpiBaselineVal = document.getElementById('kpiBaselineVal');
  const kpiCurrentVal = document.getElementById('kpiCurrentVal');
  const kpiReductionVal = document.getElementById('kpiReductionVal');
  const kpiPercentVal = document.getElementById('kpiPercentVal');
  const chartYAxis = document.getElementById('chartYAxis');
  const columnsContainer = document.getElementById('carbonChartColumns');
  const transGlow = section.querySelector('.carbon-transition-glow');
  const trackingBanner = section.querySelector('.carbon-target-tracking-banner');
  const chartWrap = section.querySelector('.carbon-chart-wrap');
  const tablesWrap = section.querySelector('.carbon-tables-wrap');

  function renderScope(scopeKey) {
    const data = CARBON_DATA[scopeKey];
    if (!data) return;

    animateKpiCounter(kpiBaselineVal, data.baselineVal, '', ' tCO₂e', false);
    animateKpiCounter(kpiCurrentVal, data.currentVal, '', ' tCO₂e', false);
    animateKpiCounter(kpiReductionVal, data.reductionVal, '-', ' tCO₂e', false);
    animateKpiCounter(kpiPercentVal, data.percentReduction, '-', '%', true);

    section.querySelectorAll('.carbon-table-card[data-table-scope]').forEach(card => {
      const tScope = card.getAttribute('data-table-scope');
      card.classList.toggle('is-scope-active', scopeKey === 'total' || tScope === scopeKey);
    });

    if (chartYAxis && data.yTicks) {
      chartYAxis.innerHTML = data.yTicks.map(t => `<span>${t}</span>`).join('');
    }

    if (columnsContainer) {
      columnsContainer.innerHTML = '';
      const maxY = data.maxY;
      const plotArea = columnsContainer.closest('.chart-plot-area');
      const existingSvg = plotArea ? plotArea.querySelector('.chart-trend-svg') : null;
      if (existingSvg) existingSvg.remove();

      const trendPts = [];

      data.years.forEach((item, idx) => {
        const col = document.createElement('div');
        col.className = 'chart-col' + (idx === 0 ? ' col-pos-first' : '') + (idx === data.years.length - 1 ? ' col-pos-last' : '');
        col.tabIndex = 0;

        const targetPct = Math.min(100, Math.max(0, (item.target / maxY) * 100));
        const actualPct = Math.min(100, Math.max(0, (item.actual / maxY) * 100));
        const isZero = item.actual === 0;
        const barStateClass = item.tagClass === 'tag-baseline'
          ? 'bar-state-baseline'
          : (item.tagClass === 'tag-over' ? 'bar-state-over' : '');

        trendPts.push({ x: (idx + 0.5) * 100, y: 100 - actualPct });

        col.innerHTML = `
          <div class="col-delta-tag ${item.tagClass}">${item.status}</div>
          <div class="col-popover">
            <div class="pop-header">
              <span class="pop-year">Year ${item.year}</span>
              <span class="pop-badge ${item.tagClass}">${item.status}</span>
            </div>
            <div class="pop-body">
              <div class="pop-row">
                <span class="pop-dot dot-target"></span>
                <span>Target: <b>${item.target.toLocaleString('en-US')} tCO₂e</b></span>
              </div>
              <div class="pop-row">
                <span class="pop-dot dot-actual"></span>
                <span>Actual: <b>${item.actual.toLocaleString('en-US')} tCO₂e</b></span>
              </div>
            </div>
            <div class="pop-formula">${item.note}</div>
          </div>
          <div class="col-bars">
            <div class="bar-wrap" title="Target: ${item.target.toLocaleString('en-US')} tCO₂e">
              <div class="bar bar-target" style="height: ${targetPct.toFixed(1)}%;"></div>
            </div>
            <div class="bar-wrap" title="Actual: ${item.actual.toLocaleString('en-US')} tCO₂e">
              <div class="bar bar-actual ${barStateClass} ${isZero ? 'is-zero' : ''}" style="height: ${isZero ? '6px' : actualPct.toFixed(1) + '%'};"></div>
            </div>
          </div>
          <div class="col-year-label">${item.year}</div>
          <div class="col-val-label">${item.actual.toLocaleString('en-US')}</div>
        `;

        col.addEventListener('click', (e) => {
          e.stopPropagation();
          const wasActive = col.classList.contains('active-col');
          section.querySelectorAll('.chart-col').forEach(c => c.classList.remove('active-col'));
          if (!wasActive) col.classList.add('active-col');
        });

        columnsContainer.appendChild(col);
      });

      if (plotArea && trendPts.length > 1) {
        const lineD = trendPts.map((pt, i) => {
          if (i === 0) return `M ${pt.x} ${pt.y}`;
          const prev = trendPts[i - 1];
          const cx = (prev.x + pt.x) / 2;
          return `C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
        }).join(' ');
        const areaD = `${lineD} L ${trendPts[trendPts.length - 1].x} 100 L ${trendPts[0].x} 100 Z`;
        const gradId = `trendGrad-${scopeKey}`;

        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('class', 'chart-trend-svg');
        svg.setAttribute('viewBox', '0 0 700 100');
        svg.setAttribute('preserveAspectRatio', 'none');
        svg.innerHTML = `
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#34d399" stop-opacity="0.45" />
              <stop offset="100%" stop-color="#34d399" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path class="chart-trend-area" d="${areaD}" fill="url(#${gradId})" />
          <path class="chart-trend-line" d="${lineD}" vector-effect="non-scaling-stroke" />
        `;
        plotArea.appendChild(svg);

        const trendLine = svg.querySelector('.chart-trend-line');
        const trendArea = svg.querySelector('.chart-trend-area');
        if (typeof gsap !== 'undefined' && trendLine && !prefersReduced) {
          const len = trendLine.getTotalLength ? trendLine.getTotalLength() : 900;
          gsap.set(trendLine, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(trendLine, { strokeDashoffset: 0, duration: 1.15, delay: 0.15, ease: 'power3.out' });
          if (trendArea) {
            gsap.fromTo(trendArea, { opacity: 0 }, { opacity: 0.25, duration: 0.9, delay: 0.35, ease: 'power2.out' });
          }
        }
      }

      if (typeof gsap !== 'undefined' && !prefersReduced) {
        gsap.fromTo(columnsContainer.querySelectorAll('.bar'),
          { scaleY: 0, transformOrigin: 'bottom' },
          { scaleY: 1, duration: 0.9, stagger: 0.045, ease: 'back.out(1.25)' }
        );
        gsap.fromTo(columnsContainer.querySelectorAll('.col-delta-tag'),
          { opacity: 0, y: 10, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.05, delay: 0.2, ease: 'back.out(1.6)' }
        );
      }
    }
  }

  document.addEventListener('click', () => {
    section.querySelectorAll('.chart-col').forEach(c => c.classList.remove('active-col'));
  });

  scopeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      scopeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderScope(btn.getAttribute('data-scope'));
    });
  });

  renderScope('scope1');

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    const carbonInner = section.querySelector('.container-wide');
    if (carbonInner) {
      gsap.fromTo(carbonInner,
        { opacity: 0.25, y: 50 },
        {
          opacity: 1, y: 0, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 92%', end: 'top 60%', scrub: 0.4 }
        }
      );
    }

    if (transGlow) {
      gsap.fromTo(transGlow,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 0.95, scale: 1.1, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 92%', end: 'top 45%', scrub: true }
        }
      );
    }

    const tl = gsap.timeline({
      scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none reverse' }
    });

    if (trackingBanner) {
      tl.fromTo(trackingBanner, { opacity: 0, y: 30, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power2.out' }, 0);
    }
    const kpiCards = section.querySelectorAll('.ckpi-card');
    if (kpiCards.length) {
      tl.fromTo(kpiCards, { opacity: 0, y: 30, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.15);
    }
    if (chartWrap) {
      tl.fromTo(chartWrap, { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0.3);
    }
    if (tablesWrap) {
      tl.fromTo(tablesWrap, { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0.45);
    }
  }
}
