import { prefersReduced } from '../utils/dom.js';

/**
 * Animated 2-layer parallax energy grid background (#solarisBgCanvas).
 */
export function initSolarisGridBackground() {
  const canvas = document.getElementById('solarisBgCanvas');
  if (!canvas || prefersReduced) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let W = 0, H = 0, dpr = 1, GRID = 72;
  const packets = [];
  const COLORS = ['#10B981', '#E8660A', '#D97706', '#0F5C4D'];

  function resize() {
    const mobileView = window.innerWidth < 768;
    dpr = mobileView ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    GRID = mobileView ? 88 : 72;
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnPacket(p) {
    const horiz = Math.random() < 0.5;
    const cols = Math.max(2, Math.ceil(W / GRID));
    const rows = Math.max(2, Math.ceil(H / GRID));
    p.horiz = horiz;
    p.dir = Math.random() < 0.5 ? 1 : -1;
    p.speed = 0.7 + Math.random() * 1.1;
    p.len = 46 + Math.random() * 60;
    p.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    if (horiz) {
      p.line = Math.floor(Math.random() * rows) * GRID;
      p.pos = p.dir > 0 ? -p.len : W + p.len;
    } else {
      p.line = Math.floor(Math.random() * cols) * GRID;
      p.pos = p.dir > 0 ? -p.len : H + p.len;
    }
  }

  function drawStaticGrid() {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(15, 92, 77, 0.055)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= W; x += GRID) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, H);
    }
    for (let y = 0; y <= H; y += GRID) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(W, y + 0.5);
    }
    ctx.stroke();
  }

  resize();
  // On mobile, draw static grid once with zero continuous RAF loop for silky-smooth scrolling
  if (window.innerWidth < 768) {
    drawStaticGrid();
    window.addEventListener('resize', () => { resize(); drawStaticGrid(); }, { passive: true });
    return;
  }

  const count = 20;
  for (let i = 0; i < count; i++) {
    const p = {};
    spawnPacket(p);
    p.pos = Math.random() * (p.horiz ? W : H);
    packets.push(p);
  }
  window.addEventListener('resize', resize, { passive: true });

  let t = 0;
  const numbersEl = document.getElementById('ch-numbers');
  function draw() {
    requestAnimationFrame(draw);
    // Pause drawing when hidden, behind opaque Hero 3D, or covered by opaque Closing/Numbers section
    if (document.hidden || window.scrollY < H * 0.75) return;
    if (numbersEl && numbersEl.getBoundingClientRect().top <= 0) return;

    t += 0.008;
    ctx.clearRect(0, 0, W, H);

    if (W >= 768) {
      const sx = W * (0.78 + Math.sin(t * 0.45) * 0.08);
      const sy = H * (0.22 + Math.cos(t * 0.35) * 0.06);
      const sunGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * 0.46);
      sunGrad.addColorStop(0, 'rgba(232, 102, 10, 0.06)');
      sunGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.04)');
      sunGrad.addColorStop(1, 'rgba(244, 247, 244, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, W, H);
    }

    const scrollOffset = (window.scrollY * 0.32) % GRID;
    const farOffset = (window.scrollY * 0.14) % (GRID * 2);

    ctx.strokeStyle = 'rgba(15, 92, 77, 0.03)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let y = -farOffset; y <= H; y += GRID * 2) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(W, y + 0.5);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(15, 92, 77, 0.06)';
    ctx.beginPath();
    for (let x = 0; x <= W; x += GRID) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, H);
    }
    for (let y = -scrollOffset; y <= H; y += GRID) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(W, y + 0.5);
    }
    ctx.stroke();

    for (let i = 0; i < packets.length; i++) {
      const p = packets[i];
      p.pos += p.speed * p.dir;

      const outOfBounds = p.horiz
        ? (p.dir > 0 ? p.pos - p.len > W : p.pos + p.len < 0)
        : (p.dir > 0 ? p.pos - p.len > H : p.pos + p.len < 0);
      if (outOfBounds) spawnPacket(p);

      const x1 = p.horiz ? p.pos : p.line + 0.5;
      const y1 = p.horiz ? (p.line - scrollOffset + GRID * 100) % H + 0.5 : p.pos;
      const x2 = p.horiz ? p.pos - p.len * p.dir : x1;
      const y2 = p.horiz ? y1 : p.pos - p.len * p.dir;

      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, 'rgba(255,255,255,0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(x1, y1, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  requestAnimationFrame(draw);
}
