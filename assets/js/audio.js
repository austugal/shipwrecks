// All sound is synthesised in the browser. No audio files.
import { S, save } from './state.js';

let ctx, master, music, wet, started = false, timer = null;
const now = () => ctx.currentTime;

export function audioOn() { return started && !S.mute; }
export function startAudio() {
  if (started) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC(); started = true;
  master = ctx.createGain(); master.gain.value = S.mute ? 0 : 0.9; master.connect(ctx.destination);
  // cheap hall: two feedback delays
  wet = ctx.createGain(); wet.gain.value = 0.35;
  const d1 = ctx.createDelay(1), d2 = ctx.createDelay(1), fb = ctx.createGain(), lp = ctx.createBiquadFilter();
  d1.delayTime.value = 0.31; d2.delayTime.value = 0.47; fb.gain.value = 0.42; lp.frequency.value = 2200;
  wet.connect(d1); d1.connect(d2); d2.connect(lp); lp.connect(fb); fb.connect(d1); d1.connect(master); d2.connect(master);
  music = ctx.createGain(); music.gain.value = 0.5; music.connect(master); music.connect(wet);
  sea(); musicLoop();
}
export function toggleMute() {
  S.mute = !S.mute; save();
  if (started) master.gain.setTargetAtTime(S.mute ? 0 : 0.9, now(), 0.2);
  return S.mute;
}

function noiseBuf(sec) {
  const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
  return b;
}
function sea() {
  const n = ctx.createBufferSource(); n.buffer = noiseBuf(6); n.loop = true;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
  const g = ctx.createGain(); g.gain.value = 0.2;
  const l1 = ctx.createOscillator(), a1 = ctx.createGain(); l1.frequency.value = 0.09; a1.gain.value = 0.13; l1.connect(a1); a1.connect(g.gain);
  const l2 = ctx.createOscillator(), a2 = ctx.createGain(); l2.frequency.value = 0.13; a2.gain.value = 260; l2.connect(a2); a2.connect(lp.frequency);
  n.connect(lp); lp.connect(g); g.connect(master); n.start(); l1.start(); l2.start();
  // hull creaks now and then
  setInterval(() => { if (Math.random() < 0.5) creak(); }, 9000);
}
function creak() {
  const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(), t = now();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(70 + Math.random() * 30, t); o.frequency.linearRampToValueAtTime(110 + Math.random() * 40, t + 0.5);
  f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 8;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.025, t + 0.15); g.gain.linearRampToValueAtTime(0, t + 0.6);
  o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + 0.7);
}

function tone(freq, t, dur, vol, type, dest) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || 'triangle'; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + 0.05);
}
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

// A slow 6/8 sea air in D dorian: bass, lute arpeggio, a whistle that comes and goes.
const CHORDS = [[38, 57, 62, 65], [36, 55, 60, 64], [41, 57, 60, 65], [33, 57, 61, 64], [38, 57, 62, 65], [43, 55, 59, 62], [36, 55, 60, 64], [38, 57, 62, 69]];
const TUNE = [[74, 0, 77, 76, 74, 0], [72, 0, 0, 76, 0, 72], [69, 0, 72, 74, 0, 77], [76, 0, 0, 73, 0, 0], [74, 0, 77, 81, 0, 79], [79, 0, 77, 74, 0, 0], [76, 0, 72, 76, 0, 79], [74, 0, 0, 0, 0, 0]];
let bar = 0, nextT = 0;
function musicLoop() {
  const E = 0.36; nextT = now() + 0.5;
  timer = setInterval(() => {
    while (nextT < now() + 0.6) {
      const c = CHORDS[bar % 8], tune = TUNE[bar % 8], lead = Math.floor(bar / 8) % 3 !== 0;
      tone(hz(c[0]), nextT, 2.0, 0.11, 'sine', music);
      tone(hz(c[0] + 7), nextT + E * 3, 1.4, 0.05, 'sine', music);
      for (let i = 0; i < 6; i++) {
        const n = c[1 + [0, 1, 2, 1, 2, 1][i]] + (i === 3 ? 12 : 0);
        tone(hz(n), nextT + i * E, 0.9, 0.035, 'triangle', music);
        if (lead && tune[i]) whistle(hz(tune[i]), nextT + i * E, tune[i + 1] === 0 ? E * 2 : E);
      }
      nextT += E * 6; bar++;
    }
  }, 200);
}
function whistle(f, t, dur) {
  const o = ctx.createOscillator(), g = ctx.createGain(), v = ctx.createOscillator(), vg = ctx.createGain();
  o.type = 'sine'; o.frequency.value = f; v.frequency.value = 5.2; vg.gain.value = f * 0.006; v.connect(vg); vg.connect(o.frequency);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.045, t + 0.06); g.gain.setValueAtTime(0.045, t + dur * 0.7); g.gain.linearRampToValueAtTime(0, t + dur + 0.12);
  o.connect(g); g.connect(music); o.start(t); v.start(t); o.stop(t + dur + 0.2); v.stop(t + dur + 0.2);
}

function burst(t, dur, vol, freq) {
  const n = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
  n.buffer = noiseBuf(Math.max(0.3, dur)); f.type = 'lowpass'; f.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  n.connect(f); f.connect(g); g.connect(master); n.start(t); n.stop(t + dur);
}
export const sfx = {
  click() { if (!audioOn()) return; tone(880, now(), 0.06, 0.05, 'square'); },
  hover() { if (!audioOn()) return; tone(1320, now(), 0.04, 0.015, 'sine'); },
  coin() { if (!audioOn()) return; const t = now(); tone(1976, t, 0.25, 0.07, 'sine', wet); tone(2637, t + 0.07, 0.5, 0.07, 'sine', wet); tone(1976, t, 0.2, 0.05, 'sine'); tone(2637, t + 0.07, 0.4, 0.05, 'sine'); },
  ping() { if (!audioOn()) return; const t = now(); tone(660, t, 0.5, 0.06, 'sine', wet); tone(660, t, 0.3, 0.05, 'sine'); },
  wrong() { if (!audioOn()) return; const t = now(); tone(140, t, 0.3, 0.09, 'sawtooth'); tone(131, t + 0.02, 0.3, 0.09, 'sawtooth'); },
  right() { if (!audioOn()) return; const t = now(); [62, 69, 74].forEach((m, i) => { tone(hz(m + 12), t + i * 0.08, 0.5, 0.07, 'triangle'); tone(hz(m + 12), t + i * 0.08, 0.6, 0.05, 'triangle', wet); }); },
  key() { if (!audioOn()) return; const t = now(); burst(t, 0.08, 0.5, 3000); tone(196, t + 0.02, 0.25, 0.12, 'square'); [74, 78, 81, 86].forEach((m, i) => tone(hz(m), t + 0.15 + i * 0.09, 0.9, 0.06, 'triangle', wet)); },
  lock() { if (!audioOn()) return; const t = now(); burst(t, 0.06, 0.7, 2500); burst(t + 0.18, 0.1, 0.8, 1200); tone(82, t + 0.18, 0.4, 0.2, 'sine'); },
  open() { // chest: groan of hinges, then a rising fanfare
    if (!audioOn()) return; const t = now();
    burst(t, 1.6, 0.3, 500);
    [50, 57, 62, 66, 69, 74, 78, 81, 86].forEach((m, i) => { tone(hz(m), t + 0.5 + i * 0.11, 2.2, 0.07, 'sawtooth', wet); tone(hz(m), t + 0.5 + i * 0.11, 1.4, 0.05, 'triangle'); });
    [62, 66, 69, 74].forEach(m => tone(hz(m + 12), t + 1.6, 3.5, 0.05, 'triangle', wet));
  },
  thunder() { if (!audioOn()) return; const t = now(); burst(t, 2.8, 0.9, 160); burst(t + 0.25, 2.2, 0.6, 90); },
  whoosh() { if (!audioOn()) return; burst(now(), 0.9, 0.25, 900); },
  page() { if (!audioOn()) return; burst(now(), 0.18, 0.18, 5000); }
};
