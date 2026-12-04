// The three trials that forge the key.
import { S, save, addGold } from './state.js';
import { sfx, startAudio } from './audio.js';
import { GATE_PLACES, GATE_WORDS, GATE_STARS } from './data-lore.js';
import { paintParchment } from './paint.js';
import { openChest } from './chest.js';
import { kmBetween } from './globe.js';

const $ = s => document.querySelector(s), pick = a => a[Math.floor(Math.random() * a.length)];
let card, onOpen, got = [0, 0, 0], earned = false;

const keySvg = () => `<svg class="keysvg" viewBox="0 0 300 80" aria-label="Key pieces earned: ${got.filter(Boolean).length} of 3">
  <g class="kp ${got[0] ? 'on' : ''}"><circle cx="45" cy="40" r="26" fill="none" stroke-width="9"/><circle cx="45" cy="40" r="9" fill="none" stroke-width="4"/></g>
  <g class="kp ${got[1] ? 'on' : ''}"><rect x="76" y="35" width="118" height="10" rx="3"/><rect x="98" y="30" width="8" height="20" rx="2"/><rect x="118" y="30" width="8" height="20" rx="2"/></g>
  <g class="kp ${got[2] ? 'on' : ''}"><rect x="198" y="35" width="62" height="10" rx="3"/><rect x="212" y="45" width="12" height="22"/><rect x="232" y="45" width="12" height="15"/><rect x="250" y="45" width="10" height="24"/></g></svg>`;
function render(html) { card.classList.remove('in'); setTimeout(() => { card.innerHTML = html + `<div class="keybar">${keySvg()}</div>`; card.classList.add('in'); wire(); }, 180); }
let wire = () => {};
function win(i, msg) {
  got[i] = 1; sfx.key(); const m = $('#g-msg'); if (m) { m.textContent = msg; m.className = 'msg ok'; }
  const kb = card.querySelector('.keybar'); if (kb) kb.innerHTML = keySvg();
  setTimeout(() => (i === 0 ? cipher() : i === 1 ? stars() : finale()), 2100);
}

export function initGate(cb) { onOpen = cb; card = $('#gate-card'); intro(); }

function intro() {
  render(`<p class="eyebrow">Lisbon · 1 November 1755</p><h2>The Captain's Chest</h2>
  <p>The great earthquake has swallowed the House of India, and with it the charts of every ship the empire ever lost. One sea chest was carried out of the fire.</p>
  <p>It opens only for a navigator, a scholar and a stargazer. Prove you are all three and the key is yours.</p>
  <div class="btns"><button class="btn gold" id="g-begin">Begin the trials</button>
  ${S.gate ? '<button class="btn" id="g-enter">You hold the key. Open it</button>' : ''}</div>
  <button class="link" id="g-skip">Skip the trials and force the lock</button>`);
  wire = () => {
    $('#g-begin').onclick = () => { startAudio(); sfx.page(); earned = true; navigator(); };
    $('#g-skip').onclick = () => { startAudio(); open(); };
    if ($('#g-enter')) $('#g-enter').onclick = () => { startAudio(); got = [1, 1, 1]; open(); };
  };
}

function navigator() {
  const place = pick(GATE_PLACES); let misses = 0;
  render(`<p class="eyebrow">Trial I · The Navigator</p><h3>Find it on the chart</h3><p class="q">${place.q}</p>
  <div class="chart"><canvas id="g-map" width="1040" height="520"></canvas><i id="g-pin"></i></div><p id="g-msg" class="msg">Tap the chart to drop your mark.</p>`);
  wire = () => {
    const cv = $('#g-map'), pin = $('#g-pin'), msg = $('#g-msg'); paintParchment(cv, false); let done = false;
    cv.onclick = e => {
      if (done) return; const r = cv.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      const ll = { lat: 90 - fy * 180, lng: fx * 360 - 180 }, km = kmBetween(ll, place);
      pin.style.cssText = `left:${fx * 100}%;top:${fy * 100}%;display:block`;
      if (km < 1400) { done = true; pin.classList.add('hit'); win(0, `${place.name}. You know your way. The first piece of the key is yours.`); return; }
      misses++; sfx.wrong(); let dl = place.lng - ll.lng; dl = ((dl + 540) % 360) - 180; const dn = place.lat - ll.lat;
      const dir = (Math.abs(dn) > 12 ? (dn > 0 ? 'north' : 'south') : '') + (Math.abs(dn) > 12 && Math.abs(dl) > 15 ? '-' : '') + (Math.abs(dl) > 15 ? (dl > 0 ? 'east' : 'west') : '');
      msg.textContent = `${Math.round(km / 100) * 100} km off course. Steer ${dir || 'closer'}.`; msg.className = 'msg bad';
      if (misses === 3) { const x = cv.getContext('2d'), px = (place.lng + 180) / 360 * cv.width + 30, py = (90 - place.lat) / 180 * cv.height - 20; x.setLineDash([10, 8]); x.lineWidth = 3; x.strokeStyle = 'rgba(150,30,20,0.8)'; x.beginPath(); x.arc(px, py, 95, 0, 7); x.stroke(); msg.textContent += ' An old hand circles a patch of the chart for you.'; }
    };
  };
}

function cipher() {
  const item = pick(GATE_WORDS), k = 3 + Math.floor(Math.random() * 20), A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const enc = [...item.w].map(c => A[(A.indexOf(c) + k) % 26]).join('');
  const ring = (r, cls) => [...A].map((c, i) => { const a = i / 26 * 6.2832 - 1.5708; return `<text class="${cls}" x="${(Math.cos(a) * r).toFixed(1)}" y="${(Math.sin(a) * r).toFixed(1)}" transform="rotate(${(i / 26 * 360).toFixed(1)} ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)})">${c}</text>`; }).join('');
  render(`<p class="eyebrow">Trial II · The Scholar</p><h3>Break the cipher</h3><p class="q">A word is hidden in these letters. ${item.clue}</p>
  <div class="cipher" id="g-out"></div>
  <div class="wheelrow"><button class="rnd" id="g-l" aria-label="Turn left">&#9664;</button>
  <svg id="g-wheel" viewBox="-112 -112 224 224"><circle r="108" class="w0"/><circle r="80" class="w1"/><circle r="54" class="w2"/>${ring(94, 'wo')}<g id="g-inner">${ring(67, 'wi')}</g><path d="M0-112v20" class="wn"/></svg>
  <button class="rnd" id="g-r" aria-label="Turn right">&#9654;</button></div>
  <input type="range" id="g-shift" min="0" max="25" value="0" aria-label="Cipher wheel position"><p id="g-msg" class="msg">Turn the inner wheel until the letters make a word.</p>`);
  wire = () => {
    const out = $('#g-out'), sl = $('#g-shift'), inner = $('#g-inner'); let done = false;
    const draw = () => { const s = +sl.value; out.innerHTML = [...enc].map(c => `<b>${A[(A.indexOf(c) - s + 26) % 26]}</b>`).join(''); inner.style.transform = `rotate(${s / 26 * 360}deg)`;
      if (s === k && !done) { done = true; sl.disabled = true; out.classList.add('ok'); win(1, `${item.w}. The second piece of the key is yours.`); } };
    sl.oninput = () => { sfx.hover(); draw(); };
    $('#g-l').onclick = () => { if (done) return; sl.value = (+sl.value + 25) % 26; sfx.click(); draw(); };
    $('#g-r').onclick = () => { if (done) return; sl.value = (+sl.value + 1) % 26; sfx.click(); draw(); };
    draw();
  };
}

function stars() {
  const st = pick(GATE_STARS), R = 185, ox = 62, oy = 200, a = st.alt * Math.PI / 180, sx = ox + Math.cos(a) * R, sy = oy - Math.sin(a) * R;
  const lat = { Lisbon: 39, 'Cape Verde': 15, Bergen: 60, Havana: 23 };
  let bg = ''; for (let i = 0; i < 46; i++) bg += `<circle cx="${(Math.random() * 400).toFixed(0)}" cy="${(Math.random() * 190).toFixed(0)}" r="${(0.4 + Math.random()).toFixed(1)}" fill="#cfe1ff" opacity="${(0.25 + Math.random() * 0.6).toFixed(2)}"/>`;
  let ticks = ''; for (let d = 0; d <= 90; d += 10) { const t = d * Math.PI / 180; ticks += `<path d="M${ox + Math.cos(t) * 44} ${oy - Math.sin(t) * 44}L${ox + Math.cos(t) * 52} ${oy - Math.sin(t) * 52}" class="tk"/>`; }
  const ports = [st.port, ...st.others].sort(() => Math.random() - 0.5);
  render(`<p class="eyebrow">Trial III · The Stargazer</p><h3>Shoot the Pole Star</h3>
  <p class="q">A pilot's oldest rule: the height of the Pole Star above the horizon is your latitude. Raise the astrolabe until its arm points at the star.</p>
  <svg id="g-sky" viewBox="0 0 400 232"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a1c"/><stop offset="1" stop-color="#16345a"/></linearGradient></defs>
  <rect width="400" height="200" fill="url(#sk)"/>${bg}<rect y="200" width="400" height="32" fill="#06121f"/><path d="M0 200H400" stroke="#6fb0c8" stroke-width="1"/>
  <g id="g-star" transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)})"><circle r="11" fill="#fff6c8" opacity=".18"/><path d="M0-9L2-2 9 0 2 2 0 9-2 2-9 0-2-2Z" fill="#fff3b0"/></g>
  <path d="M${ox + 52} ${oy}A52 52 0 0 0 ${ox} ${oy - 52}" class="arc"/>${ticks}
  <line id="g-arm" x1="${ox}" y1="${oy}" x2="${ox + 250}" y2="${oy}" class="arm"/><circle cx="${ox}" cy="${oy}" r="7" fill="#d4a84b"/></svg>
  <input type="range" id="g-alt" min="0" max="90" value="0" aria-label="Astrolabe angle"><p id="g-msg" class="msg">Altitude: <b id="g-read">0°</b></p><div class="btns" id="g-ports" hidden>${ports.map(p => `<button class="btn" data-p="${p}">${p}</button>`).join('')}</div>`);
  wire = () => {
    const sl = $('#g-alt'), arm = $('#g-arm'), msg = $('#g-msg'), box = $('#g-ports'); let locked = false, tm;
    sl.oninput = () => { if (locked) return; const v = +sl.value, t = v * Math.PI / 180; arm.setAttribute('x2', ox + Math.cos(t) * 250); arm.setAttribute('y2', oy - Math.sin(t) * 250); $('#g-read').textContent = v + '°'; clearTimeout(tm);
      if (Math.abs(v - st.alt) <= 1) tm = setTimeout(() => { locked = true; sl.disabled = true; sl.value = st.alt; $('#g-star').classList.add('lit'); sfx.right(); msg.innerHTML = `The star stands <b>${st.alt}°</b> high, so you are at ${st.alt}° North. Which port lies on this latitude?`; box.hidden = false; }, 450); };
    box.onclick = e => { const p = e.target.dataset.p; if (!p) return;
      if (p === st.port) { box.querySelectorAll('button').forEach(b => { b.disabled = true; }); win(2, `${st.port} it is. The last piece of the key is yours.`); }
      else { sfx.wrong(); e.target.disabled = true; msg.textContent = `Not ${p}. It lies near ${lat[p]}° North.`; msg.className = 'msg bad'; } };
  };
}

function finale() {
  render(`<p class="eyebrow">The key is whole</p><h3>Open the chest</h3><p>Navigator. Scholar. Stargazer. The three pieces close around each other with a click, and the old brass is suddenly warm in your hand.</p>
  <div class="btns"><button class="btn gold big" id="g-open">Turn the key</button></div>`);
  wire = () => { $('#g-open').onclick = open; };
}
function open() {
  sfx.click(); document.getElementById('gate').classList.add('opening');
  const first = earned && !S.gate && got.every(Boolean);
  openChest().then(() => { if (got.every(Boolean)) { S.gate = true; save(); } onOpen(first); if (first) addGold(100, 'The chest is open'); });
}
