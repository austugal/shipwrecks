// Lost at Sea. Boot, render loop, HUD, atlas, story.
import * as THREE from 'three';
import { S, save, on, addGold, rank, WRECKS, NATIONS, byName, markFound, yr } from './state.js';
import { startAudio, toggleMute, sfx } from './audio.js';
import { paintParchment } from './paint.js';
import { G, initGlobe, updateGlobe, resizeGlobe, flyTo, select, setFilter, setFound, showMarkers, addPlaces, ll2v } from './globe.js';
import { places, shield, pickNation, checkMissions, missionsHtml, maybeEvent } from './realm.js';
import { initLife } from './life.js';
import { FAUNA, initFauna } from './fauna.js';
import { WONDERS, initScenery } from './scenery.js';
import { GEO, initGeo } from './geo.js';
import { Chest, initChest, updateChest, resizeChest } from './chest.js';
import { initGate } from './gate.js';
import { CHAPTERS, LEGENDS } from './data-lore.js';
import { $, esc, toast, initModal, coord, icon, era } from './ui.js';
import { quiz, hunt, match } from './games.js';

let renderer, mode = 'gate', last = 0, time = 0, intro = -1, playing = false, ptr = 0, view = null, lastRank = rank().i;
const nat = w => (NATIONS[w.flag] ? w.flag : 'Other');
const filt = { q: '', nations: new Set(Object.keys(NATIONS)), cargo: '', status: '' };

async function boot() {
  const canvas = $('#gl');
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { $('#loading').innerHTML = '<p>This adventure needs a browser with WebGL switched on.</p>'; return; }
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(innerWidth, innerHeight, false);
  await Promise.race([document.fonts && document.fonts.load ? document.fonts.load('italic 40px "IM Fell English"').catch(() => 0) : 0, new Promise(r => setTimeout(r, 1500))]);
  const big = Math.min(renderer.capabilities.maxTextureSize, innerWidth < 800 ? 2048 : 4096), parch = document.createElement('canvas');
  parch.width = big; parch.height = big / 2; paintParchment(parch);
  initChest(parch); initGlobe(renderer, parch); initLife(); addPlaces(places); initFauna(places); initScenery(); initGeo(); initModal(); buildHud(); initGate(enterWorld);
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight, false); resizeChest(); resizeGlobe(); });
  document.addEventListener('pointerdown', () => startAudio(), { once: true });
  $('#loading').classList.add('out'); setTimeout(() => $('#loading').remove(), 1000);
  renderer.setAnimationLoop(frame);
  window.__las = { G, S, enterWorld, openWreck, WRECKS, skipIntro: () => { if (intro >= 0) intro = 6.99; } };
}
function frame(ms) {
  const dt = Math.min(0.05, (ms - last) / 1000 || 0.016); last = ms; time += dt;
  if (mode === 'gate') { updateChest(dt, time); renderer.render(Chest.scene, Chest.camera); return; }
  if (intro >= 0) { intro += dt; const k = Math.min(1, intro / 7); G.reveal = k * k * (3 - 2 * k); G.year = 1450 + 580 * k; if (k >= 1) { intro = -1; G.year = 2030; toast(`${WRECKS.length} wrecks charted. Your voyage begins, Captain.`); if (!S.nation) pickNation(() => { if (!view) openSide('voyage'); }); else if (!view) openSide('voyage'); } }
  if (playing) stepTime(dt);
  updateGlobe(dt, time); renderer.render(G.scene, G.camera);
}

function enterWorld() {
  mode = 'world'; document.body.className = 'mode-world'; $('#gate').remove();
  const hud = $('#hud'); hud.hidden = false; requestAnimationFrame(() => hud.classList.add('in'));
  const f = $('#flash'); f.style.transition = 'opacity 2.4s'; f.style.opacity = 0;
  Object.assign(G.cam, { lat: 38, lng: -9, dist: 1.75 }); Object.assign(G.tgt, { lat: 26, lng: -24, dist: 3.4 });
  showMarkers(true); G.enabled = true; intro = 0; sfx.whoosh();
}

/* ---------- HUD ---------- */
function stats(bump) {
  $('#st-found').textContent = S.found.length; $('#st-total').textContent = '/ ' + WRECKS.length; $('#st-gold').textContent = S.gold; $('#st-rank').textContent = rank().name;
  if (bump) { const e = document.querySelector('.stat.coin'); e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); }
}
function buildHud() {
  stats(); $('#b-sound').textContent = S.mute ? 'Sound off' : 'Sound on';
  $('#b-sound').onclick = () => { startAudio(); $('#b-sound').textContent = toggleMute() ? 'Sound off' : 'Sound on'; };
  on((ev, d) => {
    if (ev === 'gold') { stats(true); sfx.coin(); toast(`+${d.n} doubloons · ${d.why}`); const r = rank(); if (r.i > lastRank) { lastRank = r.i; setTimeout(() => { toast(`Promoted to ${r.name}`); sfx.right(); }, 900); } }
    if (ev === 'found' || ev === 'refresh') stats();
    if (ev === 'nation') crest();
    if (ev === 'found') maybeEvent();
    checkMissions();
  });
  crest(); $('#b-nation').onclick = () => { sfx.click(); pickNation(); };
  $('#dock').innerHTML = [['voyage', 'ship', 'Voyage'], ['atlas', 'compass', 'Atlas'], ['discover', 'flag', 'Discoveries'], ['legends', 'trident', 'Legends'], ['trials', 'swords', 'Trials'], ['missions', 'scroll', 'Missions']].map(b => `<button data-v="${b[0]}"><span>${icon(b[1])}</span><em>${b[2]}</em></button>`).join('');
  document.querySelectorAll('#dock button').forEach(b => { b.onclick = () => { sfx.click(); view === b.dataset.v ? closeSide() : openSide(b.dataset.v); }; });
  $('#side-x').onclick = closeSide; $('#card-x').onclick = closeCard;
  const tl = $('#tl'); tl.oninput = () => { playing = false; $('#tl-play').innerHTML = '&#9654;'; setYear(+tl.value); };
  $('#tl-play').onclick = () => { playing = !playing; $('#tl-play').innerHTML = playing ? '&#10073;&#10073;' : '&#9654;'; if (playing && +tl.value >= 2025) { tl.value = 1480; setYear(1480); } sfx.click(); };
  G.onHover = (h, x, y) => {
    const tip = $('#tip'), o = h && (h.legend || h.animal || h.place || h.wreck);
    if (!o || document.body.classList.contains('hunt')) { tip.classList.remove('on'); $('#gl').style.cursor = 'grab'; return; }
    tip.innerHTML = h.legend ? `${esc(o.name)}<small>legend</small>` : h.animal ? `${esc(o.name)}<small>${esc(o.where)}</small>` : h.place ? `${esc(o.name)}<small>${esc(o.year)}</small>` : `${esc(o.name)}<small>${yr(o.year)}</small>`; tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.classList.add('on'); $('#gl').style.cursor = 'pointer';
  };
  G.onPick = pickDefault;
}
export function pickDefault(h) { if (!h) return; if (h.legend) openLegend(h.legend); else if (h.animal) openAnimal(h.animal); else if (h.place) openPlace(h.place); else if (h.wreck) openWreck(h.wreck); else closeCard(); }
function setYear(v) {
  G.year = v >= 2025 ? 2030 : v; $('#tl-year').innerHTML = v >= 2025 ? 'All years' : `${Math.round(v)}<small>${era(v)}</small>`;
  ptr = WRECKS.findIndex(w => w.year > v); if (ptr < 0) ptr = WRECKS.length;
}
let lastPing = 0;
function stepTime(dt) {
  const tl = $('#tl'); let v = +tl.value + dt * 16; if (v >= 2025) { v = 2025; playing = false; $('#tl-play').innerHTML = '&#9654;'; }
  tl.value = v; G.year = v >= 2025 ? 2030 : v; $('#tl-year').innerHTML = v >= 2025 ? 'All years' : `${Math.round(v)}<small>${era(v)}</small>`;
  while (ptr < WRECKS.length && WRECKS[ptr].year <= v) { ptr++; if (time - lastPing > 0.16) { lastPing = time; sfx.ping(); } }
}

/* ---------- side panel ---------- */
function closeSide() { $('#side').classList.remove('open'); document.querySelectorAll('#dock button').forEach(b => b.classList.remove('on')); view = null; }
function openSide(v) {
  view = v; document.querySelectorAll('#dock button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  const body = $('#side-body'), title = { voyage: 'The Voyage', atlas: 'Atlas of Wrecks', legends: 'Bestiary and Legends', trials: 'Trials', discover: 'Discoveries', missions: 'Missions and Logbook' }[v];
  $('#side-title').textContent = title; $('#side').classList.add('open'); if (innerWidth <= 900) closeCard();
  if (v === 'voyage') {
    body.innerHTML = `<p style="margin-bottom:12px">Eight chapters. Three centuries. Sit back and let the story sail you around the world.</p>` + CHAPTERS.map((c, i) => `<button class="tile ${S.chapters.includes(c.id) ? 'done' : ''}" data-i="${i}"><span class="n">${c.n}</span><b>${esc(c.title)}</b><small>${esc(c.place)} · ${esc(c.year)}</small></button>`).join('');
    body.querySelectorAll('.tile').forEach(b => { b.onclick = () => startChapter(+b.dataset.i); });
  } else if (v === 'atlas') {
    const cargos = [...new Set(WRECKS.map(w => w.cargo))].sort(), sts = [...new Set(WRECKS.map(w => w.status))].sort();
    body.innerHTML = `<input class="search" id="f-q" type="search" placeholder="Search ship, captain, cargo, story" value="${esc(filt.q)}" aria-label="Search wrecks">
    <div class="chips">${Object.entries(NATIONS).map(([k, n]) => `<button class="chip ${filt.nations.has(k) ? 'on' : ''}" data-n="${k}" style="--c:${n.c}"><i></i>${n.label}</button>`).join('')}</div>
    <div class="sel"><select id="f-c" aria-label="Cargo"><option value="">Any cargo</option>${cargos.map(c => `<option ${filt.cargo === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
    <select id="f-s" aria-label="Status"><option value="">Any status</option>${sts.map(c => `<option ${filt.status === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div><p class="count" id="f-n"></p><div id="f-list"></div>`;
    $('#f-q').oninput = e => { filt.q = e.target.value.toLowerCase(); applyFilter(); };
    $('#f-c').onchange = e => { filt.cargo = e.target.value; applyFilter(); }; $('#f-s').onchange = e => { filt.status = e.target.value; applyFilter(); };
    body.querySelectorAll('.chip').forEach(c => { c.onclick = () => { const k = c.dataset.n; filt.nations.has(k) ? filt.nations.delete(k) : filt.nations.add(k); c.classList.toggle('on'); sfx.click(); applyFilter(); }; });
    applyFilter();
  } else if (v === 'legends') {
    body.innerHTML = `<p style="margin-bottom:12px">Monsters and curses roam your globe. So do lost cities, vanished treasures, volcanoes, wonders and the real animals the explorers met. Find them. Each one hides a piece of truth.</p>` + LEGENDS.map(L => `<button class="tile ${S.legends.includes(L.id) ? 'done' : ''}" data-id="${L.id}"><span class="n">${icon(L.kind === 'ghost' || L.kind === 'fire' ? 'ship' : L.kind === 'whirl' || L.kind === 'storm' ? 'compass' : 'trident')}</span><b>${esc(L.name)}</b><small>${esc(L.where)}</small></button>`).join('');
    const more = (label, list, ic) => `<p class="count">${label}</p>` + list.map(A => `<button class="tile ${S.fauna.includes(A.id) ? 'done' : ''}" data-a="${A.id}"><span class="n crest">${icon(ic)}</span><b>${esc(A.name)}</b><small>${esc(A.where)}</small></button>`).join('');
    const all = [...WONDERS, ...GEO], by = c => all.filter(A => A.cat === c);
    body.insertAdjacentHTML('beforeend', more('lost cities and vanished treasures', by('lost'), 'chest') + more('wonders of the world', by('wonder'), 'gem') + more('mountains', by('mountain'), 'flag') + more('volcanoes and supervolcanoes', by('volcano'), 'skull') + more('creatures of the world', FAUNA, 'compass'));
    body.querySelectorAll('.tile').forEach(b => { b.onclick = () => (b.dataset.a ? openAnimal([...FAUNA, ...WONDERS, ...GEO].find(A => A.id === b.dataset.a)) : openLegend(LEGENDS.find(L => L.id === b.dataset.id))); });
  } else if (v === 'trials') {
    body.innerHTML = `<button class="tile" id="t-quiz"><span class="n">${icon('quill')}</span><b>The Captain's Exam</b><small>Eight questions on ships, storms and sea lore. 15 doubloons for each right answer.</small></button>
    <button class="tile" id="t-hunt"><span class="n">${icon('compass')}</span><b>Wreck Hunt</b><small>The markers vanish. Point to where the ship went down. The closer you are, the richer you get.</small></button>
    <button class="tile" id="t-match"><span class="n">${icon('cards')}</span><b>Sailor's Memory</b><small>Match the pairs before the watch ends. Good for small deckhands.</small></button>
    <button class="tile" id="t-gate"><span class="n">${icon('chest')}</span><b>The Captain's Chest</b><small>Lock the chest again and replay the three entrance trials.</small></button>`;
    $('#t-quiz').onclick = quiz; $('#t-hunt').onclick = () => { closeSide(); closeCard(); hunt(pickDefault); }; $('#t-match').onclick = match; $('#t-gate').onclick = () => location.reload();
  } else if (v === 'discover') {
    const lab = { landfall: 'first landfalls', colony: 'colonies and trading posts', treasure: 'treasure islands and pirate havens', mystery: 'unsolved mysteries' };
    body.innerHTML = `<p style="margin-bottom:12px">Who got there first? Pennants on the globe mark the first landfalls, the colonies that followed and a few mysteries nobody has settled.</p>` + Object.keys(lab).map(t => `<p class="count">${lab[t]}</p>` + places.filter(p => p.type === t).map(p => `<button class="tile ${S.places.includes(p.id) ? 'done' : ''}" data-id="${p.id}"><span class="n crest">${shield(p.flag, 30)}</span><b>${esc(p.name)}</b><small>${esc(p.who)} · ${esc(p.year)}</small></button>`).join('')).join('');
    body.querySelectorAll('.tile').forEach(b => { b.onclick = () => openPlace(places.find(p => p.id === b.dataset.id)); });
  } else {
    const r = rank(), pct = r.next ? Math.round(S.gold / r.next * 100) : 100;
    body.innerHTML = `<p class="eyebrow">rank</p><h3 style="font-size:24px">${r.name}</h3><div class="bar2"><i style="width:${pct}%"></i></div>
    <p class="foot">${r.next ? `${r.next - S.gold} doubloons to ${r.nextName}.` : 'There is no higher rank on any ocean.'}</p>
    <div class="grid"><div><small>doubloons</small><b>${S.gold}</b></div><div><small>wrecks logged</small><b>${S.found.length} / ${WRECKS.length}</b></div><div><small>chapters</small><b>${S.chapters.length} / ${CHAPTERS.length}</b></div><div><small>legends found</small><b>${S.legends.length} / ${LEGENDS.length}</b></div>
    <div><small>best exam</small><b>${S.best.quiz != null ? S.best.quiz + ' / 8' : 'Not sat'}</b></div><div><small>best hunt</small><b>${S.best.hunt != null ? S.best.hunt + ' / 500' : 'Not sailed'}</b></div></div>
    ${missionsHtml()}<p class="foot">Progress is saved in this browser.</p><button class="btn sm" id="l-reset">Reset my progress</button>`;
    $('#l-reset').onclick = e => { if (e.target.dataset.sure) { localStorage.removeItem('lostatsea.v2'); location.reload(); } else { e.target.dataset.sure = 1; e.target.textContent = 'Press again to confirm'; } };
  }
}
function applyFilter() {
  const q = filt.q, fn = w => filt.nations.has(nat(w)) && (!filt.cargo || w.cargo === filt.cargo) && (!filt.status || w.status === filt.status) &&
    (!q || (w.name + ' ' + (w.captain || '') + ' ' + w.cargo + ' ' + w.shipType + ' ' + w.historicalNotes + ' ' + w.year).toLowerCase().includes(q));
  setFilter(fn); const hits = WRECKS.filter(fn); if (!$('#f-list')) return;
  $('#f-n').textContent = `${hits.length} wrecks on the chart`;
  $('#f-list').innerHTML = hits.slice(0, 120).map(rowHtml).join('') + (hits.length > 120 ? '<p class="foot" style="margin-top:8px">Narrow the search to see more.</p>' : '');
  wireRows($('#f-list'));
}
const rowHtml = w => `<button class="row ${S.found.includes(w.id) ? 'seen' : ''}" data-w="${w.i}" style="--c:${NATIONS[nat(w)].c}"><i></i><span>${esc(w.name)}</span><em>${yr(w.year)}</em></button>`;
const wireRows = el => el.querySelectorAll('.row').forEach(r => { r.onclick = () => openWreck(WRECKS[+r.dataset.w]); });

/* ---------- detail card ---------- */
function showCard(html) { $('#card-body').innerHTML = html; $('#card-body').scrollTop = 0; $('#card').classList.add('open'); G.shiftTgt = innerWidth > 900 ? 190 : 0; if (innerWidth <= 900) closeSide(); }
function closeCard() { $('#card').classList.remove('open'); select(null); G.shiftTgt = 0; }
function openWreck(w) {
  if (markFound(w)) setFound(w);
  select(w.lat, w.lng); flyTo(w.lat, w.lng, Math.min(G.tgt.dist, 2.4)); sfx.ping();
  const n = NATIONS[nat(w)], cell = (k, v) => (v || v === 0) ? `<div><small>${k}</small><b>${esc(v)}</b></div>` : '';
  const p = ll2v(w.lat, w.lng), near = WRECKS.filter(o => o !== w).map(o => [ll2v(o.lat, o.lng).dot(p), o]).sort((a, b) => b[0] - a[0]).slice(0, 4).map(o => o[1]);
  showCard(`<div class="banner" style="--c:${n.c}"><span>${esc(w.flag === 'Other' ? 'Other nations' : w.flag)}</span><em>${esc(w.status)}</em></div>
  <h2>${esc(w.name)}</h2><p class="sub">${esc(w.shipType)}, lost in ${yr(w.year)}</p>
  <div class="grid">${cell('cargo', w.cargo)}${cell('cause of loss', w.causeOfLoss)}${cell('captain', w.captain)}${cell('crew', w.crew)}${cell('burden', w.tonnage ? w.tonnage + ' tons' : '')}
  ${cell('depth', w.depth === 0 ? 'On the shore' : w.depth ? w.depth.toLocaleString() + ' m' : '')}${cell('reputed value', w.treasureEstimate)}${cell('route', w.departure ? w.departure + ' to ' + w.destination : '')}${cell('position', coord(w.lat, w.lng))}</div>
  <p class="notes">${esc(w.historicalNotes)}</p>${w.legacy && w.status !== 'Discovered' ? '<p class="foot">Carried over from the original atlas. The position is approximate and this record has not been checked against the archives.</p>' : ''}
  <div class="near"><p class="count">nearby wrecks</p>${near.map(rowHtml).join('')}</div>`);
  wireRows($('#card-body'));
}
function openAnimal(A) {
  if (!S.fauna.includes(A.id)) { S.fauna.push(A.id); save(); addGold(8, A.cat ? 'Charted: ' + A.name : 'Creature sighted'); }
  select(A.lat, A.lng); flyTo(A.lat, A.lng, 1.9); sfx.page();
  const lab = { wonder: ['Wonder', '#e2b144'], mountain: ['Mountain', '#b9c4d0'], volcano: ['Volcano', '#ff7a3a'], lost: ['Lost place', '#b48cff'] }[A.cat] || ['Fauna', '#3fbf7f'];
  showCard(`<div class="banner" style="--c:${lab[1]}"><span>${lab[0]}</span><em>${esc(A.where)}</em></div><h2>${esc(A.name)}</h2><p class="sub">${coord(A.lat, A.lng)}</p><p class="notes">${esc(A.text)}</p>`);
  if (view === 'legends') openSide('legends');
}
function crest() { $('#b-nation').innerHTML = shield(S.nation || 'Other', 30); }
function openPlace(P) {
  if (!S.places.includes(P.id)) { S.places.push(P.id); save(); addGold(10, 'Discovery charted'); }
  select(P.lat, P.lng); flyTo(P.lat, P.lng, 2.3); sfx.page();
  const c = P.type === 'mystery' ? '#b48cff' : (NATIONS[P.flag] || NATIONS.Other).c, lab = { landfall: 'First landfall', colony: 'Colony', treasure: 'Treasure island', mystery: 'Mystery' }[P.type];
  showCard(`<div class="banner" style="--c:${c}"><span>${lab}</span><em>${esc(P.year)}</em></div><div class="who">${shield(P.flag, 44)}<div><h2>${esc(P.name)}</h2><p class="sub">${esc(P.who)}</p></div></div>
  <p class="notes">${esc(P.text)}</p><div class="grid"><div><small>position</small><b>${coord(P.lat, P.lng)}</b></div></div>`);
  if (view === 'discover') openSide('discover');
}
function openLegend(L) {
  if (!S.legends.includes(L.id)) { S.legends.push(L.id); save(); addGold(15, 'Legend uncovered'); }
  select(L.lat, L.lng); flyTo(L.lat, L.lng, 2.3); if (L.kind === 'storm') sfx.thunder(); else sfx.page();
  showCard(`<div class="banner" style="--c:#b48cff"><span>Legend</span><em>${esc(L.origin)}</em></div><h2>${esc(L.name)}</h2><p class="sub">${esc(L.where)}</p>
  <p class="notes">${esc(L.tale)}</p><div class="truth"><small>the truth behind it</small>${esc(L.truth)}</div>`);
  if (view === 'legends') openSide('legends');
}

/* ---------- the voyage ---------- */
function startChapter(i) {
  const c = CHAPTERS[i], w = c.focus && byName(c.focus), L = c.legend && LEGENDS.find(x => x.id === c.legend), box = $('#cine-box'); let p = 0;
  closeSide(); closeCard(); document.body.classList.add('cine'); G.auto = false;
  flyTo(c.lat, c.lng, c.dist); if (w) select(w.lat, w.lng); else if (L) select(L.lat, L.lng); else select(c.lat, c.lng);
  if (i === 1 || i === 6) setTimeout(() => sfx.thunder(), 700);
  const draw = () => {
    const end = p >= c.text.length - 1; sfx.page();
    box.innerHTML = `<span class="num">${c.n}</span><p class="eyebrow">${esc(c.place)} · ${esc(c.year)}</p><h2>${esc(c.title)}</h2>` + c.text.slice(0, p + 1).map((t, k) => `<p class="t" ${k < p ? 'style="animation:none"' : ''}>${esc(t)}</p>`).join('') +
      (end ? `<div class="truth fact"><small>did you know</small>${esc(c.fact)}</div>` : '') +
      `<div class="btns">${end ? `<button class="btn gold" id="c-next">${i < CHAPTERS.length - 1 ? 'Next chapter' : 'Take the helm'}</button>${w || L ? '<button class="btn" id="c-go">Explore it</button>' : ''}` : '<button class="btn gold" id="c-more">Continue</button>'}<button class="btn" id="c-out">Leave the story</button></div>`;
    if (end && !S.chapters.includes(c.id)) { S.chapters.push(c.id); save(); addGold(40, `Chapter ${c.n} complete`); }
    const out = () => { document.body.classList.remove('cine'); G.auto = true; select(null); };
    $('#c-out').onclick = out;
    if (!end) $('#c-more').onclick = () => { p++; draw(); };
    else { $('#c-next').onclick = () => { if (i < CHAPTERS.length - 1) startChapter(i + 1); else { out(); toast('The globe is yours, Captain.'); openSide('atlas'); } };
      if ($('#c-go')) $('#c-go').onclick = () => { out(); w ? openWreck(w) : openLegend(L); }; }
  };
  draw();
}
boot();
