// The campaign layer: your flag, missions, events and the map of first landfalls.
import { S, save, addGold, emit, WRECKS, NATIONS } from './state.js';
import { PLACES, MISSIONS, EVENTS, IDEAS } from './data-realm.js';
import { $, esc, toast, modal, closeModal } from './ui.js';
import { sfx } from './audio.js';

export const places = PLACES.map(r => ({ id: r[0], type: r[1], name: r[2], flag: r[3], year: r[4], lat: r[5], lng: r[6], who: r[7], text: r[8] }));

let uid = 0;
export function shield(k, size = 28) {
  const id = 'sh' + (uid++), c = {
    'Portugal': '<rect width="24" height="24" fill="#f4f1e6"/><g fill="#1b3f94"><circle cx="12" cy="6.500" r="1.900"/><circle cx="12" cy="11.500" r="1.900"/><circle cx="12" cy="16.500" r="1.900"/><circle cx="7" cy="11.500" r="1.900"/><circle cx="17" cy="11.500" r="1.900"/></g><path d="M2 2h20v10c0 6-5 9-10 10C7 21 2 18 2 12z" fill="none" stroke="#c8102e" stroke-width="3.500"/>',
    'Spain': '<rect width="24" height="24" fill="#c8102e"/><rect y="8" width="24" height="8" fill="#f4c430"/>',
    'England': '<rect width="24" height="24" fill="#f4f1e6"/><path d="M10 0h4v24h-4zM0 9h24v4H0z" fill="#c8102e"/>',
    'Netherlands': '<rect width="24" height="8" fill="#ff8a1f"/><rect y="8" width="24" height="8" fill="#f4f1e6"/><rect y="16" width="24" height="8" fill="#1b3f94"/>',
    'France': '<rect width="24" height="24" fill="#1b3f94"/><g fill="#f4c430"><circle cx="8" cy="8" r="2"/><circle cx="16" cy="8" r="2"/><circle cx="12" cy="15" r="2"/></g>',
    'Pirates': '<rect width="24" height="24" fill="#111"/><circle cx="12" cy="9" r="4" fill="#eee"/><path d="M6 14l12 6M18 14L6 20" stroke="#eee" stroke-width="2"/>',
    'Ottoman': '<rect width="24" height="24" fill="#c8102e"/><circle cx="11" cy="11" r="5" fill="#f4f1e6"/><circle cx="13" cy="11" r="4" fill="#c8102e"/>',
    'United States': '<rect width="24" height="24" fill="#f4f1e6"/><path d="M0 4h24v3H0zM0 10h24v3H0zM0 16h24v3H0z" fill="#c8102e"/><rect width="11" height="10" fill="#1b3f94"/>',
    'Australia': '<rect width="24" height="24" fill="#1b3f94"/><g fill="#f4f1e6"><circle cx="8" cy="15" r="2.200"/><circle cx="16" cy="7" r="1.300"/><circle cx="18" cy="13" r="1.300"/><circle cx="14" cy="17" r="1.300"/></g>'
  }[k] || '<rect width="24" height="24" fill="#c9b88c"/><path d="M12 6l1.800 4.200 4.500.400-3.400 3 1 4.400L12 15.700 8.100 18l1-4.400-3.400-3 4.500-.400z" fill="#5a3d18"/>';
  return `<svg class="shield" width="${size}" height="${size}" viewBox="0 0 24 24"><clipPath id="${id}"><path d="M2 2h20v10c0 6-5 9-10 10C7 21 2 18 2 12z"/></clipPath><g clip-path="url(#${id})">${c}</g><path d="M2 2h20v10c0 6-5 9-10 10C7 21 2 18 2 12z" fill="none" stroke="#d4a84b" stroke-width="1.200"/></svg>`;
}

export function pickNation(after) {
  const body = modal('Choose Your Flag', `<p class="lead">Every captain sails under someone's colours. Wrecks of your own flag pay double.</p><div class="nations">${Object.keys(IDEAS).map(k => `<button class="nation ${S.nation === k ? 'on' : ''}" data-k="${k}">${shield(k, 54)}<b>${IDEAS[k][0]}</b><em>${IDEAS[k][1]}</em><small>${IDEAS[k][2]}</small></button>`).join('')}</div>`, after, true);
  body.querySelectorAll('.nation').forEach(b => { b.onclick = () => { S.nation = b.dataset.k; save(); sfx.key(); emit('nation'); toast(`You sail for ${IDEAS[S.nation][0]}`); closeModal(); }; });
}

const logged = () => WRECKS.filter(w => S.found.includes(w.id));
const val = (m, fw) => Math.min(m.n, m.s ? m.s(S) : fw.filter(m.f).length);
export function checkMissions() {
  const fw = logged();
  for (const m of MISSIONS) if (!S.missions.includes(m.id) && val(m, fw) >= m.n) {
    S.missions.push(m.id); save(); setTimeout(() => { toast(`Mission complete: ${m.t}`); sfx.right(); }, 1400); addGold(m.g, 'Mission reward');
  }
}
export function missionsHtml() {
  const fw = logged();
  return `<p class="count">missions · ${S.missions.length} of ${MISSIONS.length}</p>` + MISSIONS.map(m => { const v = val(m, fw), done = S.missions.includes(m.id);
    return `<div class="tile mission ${done ? 'done' : ''}"><span class="n">${m.g}</span><b>${esc(m.t)}</b><small>${esc(m.d)}</small><div class="prog"><i style="width:${v / m.n * 100}%"></i></div><small class="pn">${v} / ${m.n}</small></div>`; }).join('');
}

export function maybeEvent() {
  if (S.found.length % 6 !== 0 || !$('#modal').hidden || document.body.classList.contains('cine') || document.body.classList.contains('hunt')) return;
  const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
  setTimeout(() => {
    if (!$('#modal').hidden) return; sfx.page();
    const body = modal(ev.t, `<div class="seal">!</div><p class="lead">${esc(ev.x)}</p>${ev.o.map((o, i) => `<button class="btn wide" data-i="${i}">${esc(o.l)}</button>`).join('')}`, null, true);
    body.querySelectorAll('.btn').forEach(b => { b.onclick = () => {
      const o = ev.o[+b.dataset.i], r = o.r[Math.floor(Math.random() * o.r.length)], g = r[0];
      body.innerHTML = `<div class="seal ${g < 0 ? 'bad' : ''}">${g > 0 ? '+' + g : g}</div><p class="lead">${esc(r[1])}</p><button class="btn gold wide" id="ev-ok">${g < 0 ? 'So be it' : 'Excellent'}</button>`;
      $('#ev-ok').onclick = closeModal;
      if (g > 0) addGold(g, ev.t); else if (g < 0) { S.gold = Math.max(0, S.gold + g); save(); sfx.wrong(); emit('refresh'); }
    }; });
  }, 2600);
}
