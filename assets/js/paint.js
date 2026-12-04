// Paints the world twice: as a living strategy-game map and as an old sea chart.
import { LAND, LAND_K } from './land.js';

function rng(seed) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const X = (lng, W) => (lng + 180) / 360 * W, Y = (lat, H) => (90 - lat) / 180 * H;

// The source rings are stitched across the antimeridian, so each one is unwrapped into a
// continuous run of longitudes and repeated on the far edge of the map where it spills over.
// Rings that circle a pole (Antarctica) are closed down to the pole for filling only.
export function landPath(W, H) {
  const fill = new Path2D(), line = new Path2D();
  for (const r of LAND) {
    const xs = [], ys = []; let off = 0, prev = null, mn = 1e9, mx = -1e9;
    for (let i = 0; i < r.length; i += 2) {
      const lng = r[i] / LAND_K; if (prev !== null) { if (lng - prev > 180) off -= 360; else if (lng - prev < -180) off += 360; } prev = lng;
      const u = lng + off; xs.push(u); ys.push(r[i + 1] / LAND_K); if (u < mn) mn = u; if (u > mx) mx = u;
    }
    const n = xs.length, polar = Math.abs(xs[n - 1] - xs[0]) > 180, pole = ys[0] < 0 ? -90 : 90;
    const draw = dx => {
      for (let i = 0; i < n; i++) { const x = (xs[i] + dx + 180) / 360 * W, y = (90 - ys[i]) / 180 * H; if (i) { fill.lineTo(x, y); line.lineTo(x, y); } else { fill.moveTo(x, y); line.moveTo(x, y); } }
      if (polar) { fill.lineTo((xs[n - 1] + dx + 180) / 360 * W, (90 - pole) / 180 * H); fill.lineTo((xs[0] + dx + 180) / 360 * W, (90 - pole) / 180 * H); } else line.closePath();
      fill.closePath();
    };
    draw(0); if (mx > 180 || polar) draw(-360); if (mn < -180 || polar) draw(360);
  }
  return { fill, line };
}
function blobs(ctx, W, H, n, rmin, rmax, cols, amin, amax, R) {
  for (let i = 0; i < n; i++) {
    const x = R() * W, y = R() * H, r = rmin + R() * (rmax - rmin);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r), c = cols[Math.floor(R() * cols.length)], a = amin + R() * (amax - amin);
    g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

export function paintWorld(c) {
  const W = c.width, H = c.height, ctx = c.getContext('2d'), R = rng(7), s = W / 4096, path = landPath(W, H);
  let g = ctx.createLinearGradient(0, 0, 0, H);
  [[0, '#0b2238'], [0.2, '#0c3a5c'], [0.38, '#0e5673'], [0.5, '#11647d'], [0.62, '#0e5673'], [0.8, '#0c3a5c'], [1, '#0b2238']].forEach(k => g.addColorStop(k[0], k[1]));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  blobs(ctx, W, H, 500, 30 * s, 220 * s, ['8,24,48', '30,120,150', '10,60,90'], 0.04, 0.14, R);
  // shallow water glowing around every coast
  ctx.lineJoin = 'round';
  [[46, 0.07], [28, 0.09], [15, 0.13], [7, 0.2]].forEach(k => { ctx.lineWidth = k[0] * s; ctx.strokeStyle = `rgba(72,214,214,${k[1]})`; ctx.stroke(path.line); });
  // land, banded by climate
  ctx.save(); ctx.clip(path.fill, 'evenodd');
  g = ctx.createLinearGradient(0, 0, 0, H);
  [[0, '#f6f8f7'], [0.09, '#e3e9e2'], [0.14, '#8a9a80'], [0.21, '#3d6843'], [0.29, '#5a8a46'], [0.345, '#9fa457'], [0.375, '#d6ba78'], [0.405, '#c9ad68'], [0.44, '#7fa248'],
   [0.5, '#2c7a3b'], [0.555, '#6c9a45'], [0.6, '#b9a55e'], [0.635, '#d1a865'], [0.68, '#86a052'], [0.74, '#527248'], [0.8, '#8d998c'], [0.85, '#eef2f1'], [1, '#ffffff']].forEach(k => g.addColorStop(k[0], k[1]));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  blobs(ctx, W, H, 2600, 8 * s, 70 * s, ['20,50,20', '240,225,160', '90,60,30', '30,90,40'], 0.05, 0.16, R);
  // inner coast shadow for a raised, painted look
  ctx.lineWidth = 10 * s; ctx.strokeStyle = 'rgba(20,40,20,0.16)'; ctx.stroke(path.line);
  ctx.restore();
  ctx.lineWidth = 2.2 * s; ctx.strokeStyle = 'rgba(246,232,184,0.85)'; ctx.stroke(path.line);
  // faint hex board over everything
  const hs = W / 150, hh = hs * Math.sqrt(3) / 2; ctx.lineWidth = Math.max(1, 1 * s); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.beginPath();
  for (let row = 0, y = 0; y < H + hs; row++, y += hs * 1.5) if (y > H * 0.14 && y < H * 0.86) for (let x = (row % 2) * hh; x < W + hh; x += hh * 2) {
    ctx.moveTo(x, y - hs); ctx.lineTo(x + hh, y - hs / 2); ctx.lineTo(x + hh, y + hs / 2); ctx.lineTo(x, y + hs);
  }
  ctx.stroke();
}

export function paintMask(c) {
  const ctx = c.getContext('2d'); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = '#fff'; ctx.fill(landPath(c.width, c.height).fill, 'evenodd');
}

export function paintParchment(c, labels = true) {
  const W = c.width, H = c.height, ctx = c.getContext('2d'), R = rng(21), s = W / 4096, path = landPath(W, H);
  ctx.fillStyle = '#e6d3a3'; ctx.fillRect(0, 0, W, H);
  blobs(ctx, W, H, 260, 60 * s, 420 * s, ['150,105,50', '245,232,196', '120,80,40'], 0.04, 0.13, R);
  // rhumb lines from wind roses
  const roses = [[-35, 28], [-150, 8], [78, -22], [150, 32], [-100, -42], [20, -48]];
  ctx.lineWidth = Math.max(0.6, 1.1 * s);
  roses.forEach(r => { const x = X(r[0], W), y = Y(r[1], H);
    for (let k = 0; k < 32; k++) { const a = k / 32 * Math.PI * 2; ctx.strokeStyle = k % 4 === 0 ? 'rgba(120,45,30,0.22)' : 'rgba(90,60,25,0.13)';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * W, y + Math.sin(a) * W); ctx.stroke(); } });
  // land
  ctx.lineJoin = 'round';
  [[30, 0.05], [16, 0.07], [8, 0.1]].forEach(k => { ctx.lineWidth = k[0] * s; ctx.strokeStyle = `rgba(92,58,24,${k[1]})`; ctx.stroke(path.line); });
  ctx.save(); ctx.clip(path.fill, 'evenodd'); ctx.fillStyle = '#d2b47a'; ctx.fillRect(0, 0, W, H);
  blobs(ctx, W, H, 900, 14 * s, 110 * s, ['120,80,35', '236,214,160'], 0.05, 0.14, R); ctx.restore();
  ctx.lineWidth = Math.max(1, 2.4 * s); ctx.strokeStyle = 'rgba(74,44,18,0.85)'; ctx.stroke(path.line);
  // compass roses
  roses.slice(0, 4).forEach(r => { const x = X(r[0], W), y = Y(r[1], H), rad = 58 * s;
    for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, len = k % 4 === 0 ? rad : k % 2 === 0 ? rad * 0.68 : rad * 0.4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a - 0.12) * len * 0.3, y + Math.sin(a - 0.12) * len * 0.3); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.closePath();
      ctx.fillStyle = k % 4 === 0 ? 'rgba(122,36,24,0.8)' : 'rgba(60,40,20,0.7)'; ctx.fill(); }
    ctx.beginPath(); ctx.arc(x, y, rad * 0.78, 0, 7); ctx.strokeStyle = 'rgba(74,44,18,0.5)'; ctx.lineWidth = 1.5 * s; ctx.stroke(); });
  if (!labels) return;
  ctx.fillStyle = 'rgba(70,40,16,0.62)'; ctx.textAlign = 'center';
  const text = (t, lng, lat, px) => { ctx.font = `italic ${px * s}px "IM Fell English", "Cormorant Garamond", Georgia, serif`; try { ctx.letterSpacing = (px * 0.3 * s) + 'px'; } catch (e) { /* older browsers */ } ctx.fillText(t, X(lng, W), Y(lat, H)); };
  text('OCEANVS ATLANTICVS', -34, 12, 44); text('MARE PACIFICVM', -138, -14, 52); text('OCEANVS INDICVS', 76, -34, 44);
  text('TERRA AVSTRALIS INCOGNITA', 60, -70, 46); text('HIC SVNT DRACONES', -112, -52, 34); text('MAR DEL ZUR', -100, 22, 30);
  text('NOVA HOLLANDIA', 134, -24, 26); text('MARE AETHIOPICVM', -8, -32, 28); text('AMERICA', -62, -8, 34); text('AFRICA', 20, 10, 38); text('ASIA', 92, 46, 44);
}

// Soft cloud bands for the living map.
export function paintClouds(c) {
  const W = c.width, H = c.height, ctx = c.getContext('2d'), R = rng(99);
  ctx.clearRect(0, 0, W, H);
  for (let k = 0; k < 70; k++) {
    const cx = R() * W, cy = H * (0.16 + R() * 0.68), n = 20 + R() * 50, spread = 60 + R() * 200;
    for (let i = 0; i < n; i++) {
      const x = cx + (R() - 0.5) * spread * 2.4, y = cy + (R() - 0.5) * spread * 0.7, r = 10 + R() * 46;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,255,255,${0.05 + R() * 0.12})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
      if (x < r) { ctx.save(); ctx.translate(W, 0); ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
    }
  }
}
