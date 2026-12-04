// Player progress, saved in the browser, plus the merged wreck dataset.
import { WRECKS_BASE } from './data-wrecks.js';
import { EXTRA_1 } from './data-extra-1.js';
import { EXTRA_2 } from './data-extra-2.js';
import { EXTRA_3 } from './data-extra-3.js';
import { EXTRA_4 } from './data-extra-4.js';
import { EXTRA_5 } from './data-extra-5.js';

const KEY = 'lostatsea.v2';
const def = { gold: 0, found: [], chapters: [], legends: [], gate: false, mute: false, best: {}, nation: null, missions: [], places: [], fauna: [] };
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
export const S = Object.assign({}, def, load());
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }

const subs = [];
export function on(fn) { subs.push(fn); }
export function emit(ev, d) { subs.forEach(f => f(ev, d)); }
export function addGold(n, why) { if (!n) return; S.gold += n; save(); emit('gold', { n, why }); }

export const RANKS = [[0, 'Cabin Boy'], [150, 'Deckhand'], [400, 'Helmsman'], [800, 'Pilot'], [1500, 'Captain'], [3000, 'Admiral of the Ocean Sea']];
export function rank() {
  let i = 0; RANKS.forEach((r, k) => { if (S.gold >= r[0]) i = k; });
  const next = RANKS[i + 1];
  return { i, name: RANKS[i][1], next: next ? next[0] : null, nextName: next ? next[1] : null };
}

export const NATIONS = {
  'Portugal': { c: '#2fbf71', label: 'Portugal' },
  'Spain': { c: '#f4c430', label: 'Spain' },
  'England': { c: '#e5484d', label: 'England / Britain' },
  'Netherlands': { c: '#ff8a1f', label: 'Netherlands' },
  'France': { c: '#5b9dff', label: 'France' },
  'Ottoman': { c: '#c77dff', label: 'Ottoman Empire' },
  'Pirates': { c: '#f2f2f2', label: 'Pirates' },
  'United States': { c: '#5fd4e6', label: 'United States' },
  'Australia': { c: '#ff8fb1', label: 'Australia' },
  'Other': { c: '#c9b88c', label: 'Other nations' }
};
const STATUS = { D: 'Discovered', L: 'Never found', P: 'Disputed' };
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

function build() {
  const seen = new Set(), out = [];
  let id = 1000;
  for (const r of [...EXTRA_1, ...EXTRA_2, ...EXTRA_3, ...EXTRA_4, ...EXTRA_5]) {
    const k = norm(r[0]) + r[2];
    if (seen.has(k)) continue; seen.add(k);
    out.push({ id: id++, name: r[0], flag: r[1], year: r[2], lat: r[3], lng: r[4], shipType: r[5], cargo: r[6],
      causeOfLoss: r[7], status: STATUS[r[8]], depth: r[9], historicalNotes: r[10] });
  }
  // older records are kept unless a documented entry above covers the same ship
  for (const w of WRECKS_BASE) {
    const k = norm(w.name) + w.year;
    if (seen.has(k)) continue; seen.add(k);
    for (const f in w) if (typeof w[f] === 'string') w[f] = w[f].replace(/\s*\u2014\s*/g, ', ');
    out.push(Object.assign({}, w, { legacy: true, status: w.status === 'Discovered' ? 'Discovered' : 'Unlocated' }));
  }
  out.sort((a, b) => a.year - b.year);
  out.forEach((w, i) => { w.i = i; });
  return out;
}
export const WRECKS = build();
export const yr = y => (y < 0 ? -y + ' BC' : y < 1000 ? 'AD ' + y : String(y));
export const byName = n => WRECKS.find(w => w.name === n);
export function markFound(w) {
  if (S.found.includes(w.id)) return false;
  S.found.push(w.id); save(); const own = S.nation && w.flag === S.nation; addGold(own ? 10 : 5, own ? 'A wreck of your own flag' : 'Wreck logged'); emit('found', w); return true;
}
