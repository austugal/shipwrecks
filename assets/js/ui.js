// Small shared helpers for the interface.
export const $ = s => document.querySelector(s);
export const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const ICONS = {
  ship: '<path d="M2 15.500h20l-3 5.500H5zM11 2h1.500v12.500H11z"/><path d="M13.200 3.500c4 1 5.300 4.500 5.300 10.500h-5.300zM10.300 5.500C7 6.500 5 9.500 4.500 14h5.800z"/>',
  compass: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M12 2.500l2.300 7.200 7.200 2.300-7.200 2.300L12 21.500l-2.300-7.200L2.500 12l7.200-2.300z"/><circle cx="12" cy="12" r="1.600" fill="#0d2136"/>',
  flag: '<path d="M5 2h2v20H5z"/><path d="M8 3h12l-3.500 4.500L20 12H8z"/>',
  trident: '<path d="M11 22v-9H8a4 4 0 0 1-4-4V3h2v6a2 2 0 0 0 2 2h3V2h2v9h3a2 2 0 0 0 2-2V3h2v6a4 4 0 0 1-4 4h-3v9z"/>',
  swords: '<path d="M4 2.500l13.500 13.500-1.500 1.500L2.500 4zM20 2.500L6.500 16l1.500 1.500L21.500 4z"/><path d="M5.500 15l3.500 3.500-1.500 1.500-1-1-2.500 2.500-1.500-1.500L5 17.500l-1-1zM18.500 15L15 18.500l1.500 1.500 1-1 2.500 2.500 1.500-1.500-2.500-2.500 1-1z"/>',
  scroll: '<path d="M4 3h16v3H4zM6 7h12v10H6zM4 18h16v3H4z"/><path d="M8.500 9.500h7V11h-7zM8.500 13h7v1.500h-7z" fill="#0d2136"/>',
  skull: '<path fill-rule="evenodd" d="M12 2a8 8 0 0 0-8 8c0 2.800 1.300 4.800 3 6v3h2v-2h2v2h2v-2h2v2h2v-3c1.700-1.200 3-3.200 3-6a8 8 0 0 0-8-8zM8.500 8.500a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400zm7 0a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400z"/>',
  quill: '<path d="M20 2C12 3 7 8 5 16l-2 6 1.500.500L6.500 18c6-1 11-5 13.500-16zM8 15c1.500-4 4.500-7.500 9-10-3 3.500-5.500 7-9 10z"/>',
  cards: '<rect x="3" y="5" width="11" height="15" rx="1.500" transform="rotate(-8 8 12)"/><rect x="10" y="4" width="11" height="15" rx="1.500" transform="rotate(8 16 12)" opacity=".7"/>',
  chest: '<path d="M3 11h18v9H3zM5 4h14a2 2 0 0 1 2 2v4H3V6a2 2 0 0 1 2-2z"/><rect x="10.500" y="9" width="3" height="4.500" fill="#0d2136"/>',
  gem: '<path d="M6 3h12l4 6-10 12L2 9zM6.500 9h11L12 17.500z" fill-rule="evenodd"/>'
};
export const icon = n => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[n] || ''}</svg>`;

export function toast(text) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = text;
  $('#toasts').appendChild(t); setTimeout(() => t.remove(), 3500);
}
let onClose = null;
export function modal(title, html, closed, paper) {
  $('#modal-title').textContent = title; $('#modal-body').innerHTML = html; $('#modal').hidden = false; onClose = closed || null;
  $('#modal .sheet').classList.toggle('paper', !!paper);
  return $('#modal-body');
}
export function closeModal() { $('#modal').hidden = true; const f = onClose; onClose = null; if (f) f(); }
export function initModal() {
  $('#modal-x').onclick = closeModal;
  $('#modal').addEventListener('pointerdown', e => { if (e.target.id === 'modal') closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });
}
export const coord = (lat, lng) => `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lng).toFixed(2)}° ${lng >= 0 ? 'E' : 'W'}`;
export function era(y) {
  return y < 1415 ? 'Before the Caravels' : y < 1600 ? 'Age of Discovery' : y < 1690 ? 'Age of the Companies' : y < 1730 ? 'Golden Age of Piracy' : y < 1830 ? 'Age of Sail' : y < 1914 ? 'Age of Steam' : 'Age of Steel';
}
