// The trials: an exam, a hunt across the globe, and a memory game for small deckhands.
import { S, save, addGold, WRECKS, NATIONS, byName } from './state.js';
import { sfx } from './audio.js';
import { G, flyTo, select, showMarkers, kmBetween } from './globe.js';
import { QUIZ } from './data-lore.js';
import { $, esc, shuffle, modal, closeModal } from './ui.js';

const best = (k, v, lower) => { if (S.best[k] == null || (lower ? v < S.best[k] : v > S.best[k])) { S.best[k] = v; save(); return true; } return false; };

export function quiz() {
  const big = ['Portugal', 'Spain', 'England', 'Netherlands', 'France'];
  const gen = shuffle(WRECKS.filter(w => !w.legacy && big.includes(w.flag))).slice(0, 2).map(w => {
    const o = shuffle([w.flag, ...shuffle(big.filter(f => f !== w.flag)).slice(0, 3)]);
    return { q: `Under which flag did the ${w.name} sail when she was lost in ${w.year}?`, o: o.map(f => NATIONS[f].label), a: o.indexOf(w.flag), x: w.historicalNotes.split('. ')[0] + '.' };
  });
  const qs = shuffle(shuffle(QUIZ).slice(0, 6).concat(gen)); let i = 0, score = 0;
  const body = modal("The Captain's Exam", '');
  const draw = () => {
    const q = qs[i];
    body.innerHTML = `<p class="qn">question ${i + 1} of ${qs.length} · ${score} right</p><p class="qq">${esc(q.q)}</p>${q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}<p class="msg" id="q-x"></p><div class="btns" id="q-n"></div>`;
    body.querySelectorAll('.opt').forEach(b => { b.onclick = () => {
      body.querySelectorAll('.opt').forEach(x => { x.disabled = true; }); const k = +b.dataset.k;
      if (k === q.a) { score++; b.classList.add('right'); sfx.right(); } else { b.classList.add('wrong'); body.querySelector(`[data-k="${q.a}"]`).classList.add('right'); sfx.wrong(); }
      $('#q-x').textContent = q.x; $('#q-n').innerHTML = `<button class="btn gold">${i < qs.length - 1 ? 'Next question' : 'See my result'}</button>`;
      $('#q-n button').onclick = () => { i++; i < qs.length ? draw() : end(); };
    }; });
  };
  const end = () => {
    const verdict = score === 8 ? 'Flawless. The Admiralty wants a word.' : score >= 6 ? 'A fine navigator.' : score >= 4 ? 'You will not sink the ship. Probably.' : 'Back to swabbing the deck.';
    const rec = best('quiz', score);
    body.innerHTML = `<p class="big">${score} / ${qs.length}</p><p class="ctr">${verdict}${rec ? ' A new personal best.' : ''}</p><div class="btns" style="justify-content:center"><button class="btn gold" id="q-again">Sit it again</button><button class="btn" id="q-done">Back to the globe</button></div>`;
    $('#q-again').onclick = quiz; $('#q-done').onclick = closeModal; addGold(score * 15, "Captain's Exam");
  };
  draw();
}

const FAMOUS = ['RMS Titanic', 'Batavia', 'Bom Jesus', 'Whydah Gally', 'Nuestra Señora de Atocha', 'HMS Pandora', 'Endurance', 'Vasa', 'Mary Rose', 'HMS Bounty', 'San José', 'Santo Cristo de Burgos', 'HMAS Sydney',
  "Queen Anne's Revenge", 'Méduse', 'HMS Sirius', 'Essex', 'Sea Venture', 'RMS Lusitania', 'Santa María', 'Dunbar', 'SS Yongala', 'HMS Erebus', 'Bismarck', 'La Boussole', 'HMS Wager', 'Loch Ard', 'San Agustín'];
export function hunt(restore) {
  const targets = shuffle(FAMOUS.map(byName).filter(Boolean)).slice(0, 5), bar = $('#huntbar'); let r = 0, total = 0, waiting = false;
  document.body.classList.add('hunt'); showMarkers(false); select(null); G.shiftTgt = 0; bar.hidden = false; $('#tip').classList.remove('on');
  const finish = quit => {
    bar.hidden = true; document.body.classList.remove('hunt'); showMarkers(true); G.onPick = restore; select(null);
    if (quit) return; const rec = best('hunt', total);
    const body = modal('Wreck Hunt', `<p class="big">${total}</p><p class="ctr">points out of 500. ${total > 400 ? 'You could find a doubloon in a hurricane.' : total > 250 ? 'A steady hand on the chart.' : 'The sea is large. Keep exploring.'}${rec ? ' A new personal best.' : ''}</p><div class="btns" style="justify-content:center"><button class="btn gold" id="h-again">Hunt again</button><button class="btn" id="h-done">Back to the globe</button></div>`);
    body.querySelector('#h-again').onclick = () => { closeModal(); hunt(restore); }; body.querySelector('#h-done').onclick = closeModal; addGold(Math.round(total / 5), 'Wreck Hunt');
  };
  const ask = () => {
    const w = targets[r]; waiting = true; select(null); flyTo(G.tgt.lat, G.tgt.lng, 3.5);
    bar.innerHTML = `<p class="eyebrow">wreck hunt · round ${r + 1} of 5 · ${total} points</p><h3>Where was the ${esc(w.name)} lost?</h3><p>${esc(w.shipType)}, ${w.year}. ${esc(w.causeOfLoss)}. Spin the globe and tap the spot.</p><button class="link" id="h-quit">Abandon the hunt</button>`;
    $('#h-quit').onclick = () => finish(true);
  };
  G.onPick = h => {
    if (!h || !waiting) return; waiting = false; const w = targets[r], km = kmBetween(h.ll, w), pts = Math.max(0, Math.round(100 - km / 45)); total += pts;
    select(w.lat, w.lng); flyTo(w.lat, w.lng, 2.7); pts > 60 ? sfx.right() : pts > 0 ? sfx.ping() : sfx.wrong();
    bar.innerHTML = `<p class="eyebrow">round ${r + 1} of 5 · ${total} points</p><h3>${Math.round(km).toLocaleString()} km away. ${pts} points.</h3><p>${esc(w.historicalNotes.split('. ').slice(0, 2).join('. '))}.</p><div class="btns" style="justify-content:center"><button class="btn gold sm" id="h-next">${r < 4 ? 'Next wreck' : 'See the tally'}</button></div>`;
    $('#h-next').onclick = () => { r++; r < 5 ? ask() : finish(false); };
  };
  ask();
}

export function match() {
  const sym = ['⚓', '☠', '♛', '✠', '⚔', '☼', '♆', '⚜'].map(s => s + '︎'), deck = shuffle(sym.concat(sym)); let open = [], moves = 0, done = 0, busy = false;
  const body = modal("Sailor's Memory", `<p class="qn" id="m-n">turn two cards. find the pairs.</p><div class="mem">${deck.map((s, i) => `<button class="mc" data-i="${i}" aria-label="Card ${i + 1}"><span>${s}</span></button>`).join('')}</div>`);
  body.querySelectorAll('.mc').forEach(c => { c.onclick = () => {
    if (busy || c.classList.contains('up')) return; c.classList.add('up'); sfx.page(); open.push(c); if (open.length < 2) return;
    moves++; $('#m-n').textContent = `${moves} turns · ${done} of 8 pairs`; const [a, b] = open; open = [];
    if (deck[a.dataset.i] === deck[b.dataset.i]) {
      a.classList.add('got'); b.classList.add('got'); done++; sfx.right(); $('#m-n').textContent = `${moves} turns · ${done} of 8 pairs`;
      if (done === 8) setTimeout(() => { const rec = best('match', moves, true);
        body.innerHTML = `<p class="big">${moves}</p><p class="ctr">turns to clear the deck.${rec ? ' A new personal best.' : ''}</p><div class="btns" style="justify-content:center"><button class="btn gold" id="m-again">Play again</button><button class="btn" id="m-done">Back to the globe</button></div>`;
        $('#m-again').onclick = match; $('#m-done').onclick = closeModal; addGold(Math.max(20, 80 - Math.max(0, moves - 8) * 3), "Sailor's Memory"); }, 700);
    } else { busy = true; sfx.wrong(); setTimeout(() => { a.classList.remove('up'); b.classList.remove('up'); busy = false; }, 850); }
  }; });
}
