// Shared pieces for the educational reels (L1, L2)
import { character, livingRoom, couch, couchFront, DEFS } from './cast.js';
import * as A from './assets.js';
import * as W from './walk_assets.js';
export const { clamp, range, ease, back, pop, textBox, caption, reaction, bubble, appEnd, phoneClose, street } = A;
export { character, livingRoom, couch, couchFront, DEFS, W };
export const INK = '#2a2030', OR = '#f26b1d', FONT = "Montserrat, Inter, Arial, sans-serif";
export const at = (x, y, s, inner, r = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})">${inner}</g>`;
export const svg = b => `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${DEFS}${b}</svg>`;
export const top = (txt, k = 1, size = 62) => textBox(540, 330, txt, { size, k: k >= 1 ? 1 : back(k) });
export const walker = (who, x, y, s, t, speed = 1, mood = 'happy', flip = false) =>
  `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${character(who, { pose: 'walk', phase: t * 7 * speed, mood })}</g>`;
export function crack(px, py, k) {
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let cr = '';
  for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2 + rnd(i) * 0.4; let d = `M${px},${py}`;
    for (let j = 1; j <= 4; j++) { const r = j * (90 + rnd(i * 7 + j) * 90) * k; d += ` L${px + Math.cos(a + (rnd(i + j) - 0.5) * 0.4) * r},${py + Math.sin(a + (rnd(i * 3 + j) - 0.5) * 0.4) * r}`; }
    cr += `<path d="${d}" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round"/>`; }
  return cr;
}
export function flash(t0, t) { return t > t0 ? `<rect width="1080" height="1920" fill="#fff" opacity="${0.85 * Math.exp(-(t - t0) * 12)}"/>` : ''; }
export function shakeG(t, t0, t1, amp, inner) { const k = t > t0 && t < t1 ? (1 - range(t, t0, t1)) * amp : 0; return `<g transform="translate(${Math.sin(t * 70) * k},${Math.cos(t * 90) * k * 0.6})">${inner}</g>`; }
// line chart card. curves: [{pts:[[x0..1,y0..1]], col, k (draw progress), label}]
export function chart(x, y, w, h, curves, { title = '', xlab = "time after meal →", ylab = 'blood sugar', k = 1 } = {}) {
  let s = `<g transform="translate(${x},${y}) scale(${back(clamp(k))})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="40" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  const L = -w / 2 + 90, R = w / 2 - 50, T = -h / 2 + 110, B = h / 2 - 90;
  s += `<path d="M${L},${T - 20} L${L},${B} L${R + 10},${B}" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${title ? "" : `<text x="${L}" y="${T - 40}" font-family="${FONT}" font-weight="800" font-size="30" fill="#6a6470">${ylab} ↑</text>`}
  <text x="${R}" y="${B + 55}" text-anchor="end" font-family="${FONT}" font-weight="800" font-size="30" fill="#6a6470">${xlab}</text>`;
  if (title) s += `<text x="0" y="${-h / 2 + 62}" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="40" fill="${INK}">${title}</text>`;
  for (const c of curves) {
    const n = c.pts.length, upto = Math.max(1, Math.floor((n - 1) * clamp(c.k ?? 1)) + 1);
    const P = c.pts.slice(0, upto).map(([px, py]) => [L + px * (R - L), B - py * (B - T)]);
    s += `<path d="M${P.map(p => p.join(',')).join(' L')}" stroke="${c.col}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const e = P[P.length - 1]; s += `<circle cx="${e[0]}" cy="${e[1]}" r="16" fill="${c.col}" stroke="${INK}" stroke-width="5"/>`;
    const pk = P.reduce((m, p) => p[1] < m[1] ? p : m, P[0]);
    if (c.label && (c.k ?? 1) >= 1) s += `<g transform="translate(${pk[0] + 160 + (c.dx || 0)},${pk[1] + (c.dy || 0)})"><rect x="${-c.label.length * 9.5 - 22}" y="-30" width="${c.label.length * 19 + 44}" height="52" rx="16" fill="${c.col}"/><text x="0" y="7" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="28" fill="#fff">${c.label}</text></g>`;
  }
  return s + `</g>`;
}
export const curve = (f, n = 60) => [...Array(n)].map((_, i) => [i / (n - 1), f(i / (n - 1))]);
export function plate(x, y, s = 1, empty = true) {
  return at(x, y, s, `<ellipse rx="150" ry="52" fill="#fff" stroke="${INK}" stroke-width="7"/><ellipse rx="95" ry="30" fill="#efeae4" stroke="${INK}" stroke-width="4"/>` +
    (empty ? `<path d="M-40,-4 q20,-10 40,0" stroke="#c9a27a" stroke-width="6" fill="none"/>` : `<ellipse cx="-20" cy="-12" rx="50" ry="22" fill="#e9a54a" stroke="${INK}" stroke-width="4"/><circle cx="35" cy="-14" r="20" fill="#6cbf5a" stroke="${INK}" stroke-width="4"/>`) +
    `<rect x="170" y="-60" width="14" height="110" rx="6" fill="#b9b4bf" stroke="${INK}" stroke-width="4"/><rect x="-186" y="-60" width="14" height="110" rx="6" fill="#b9b4bf" stroke="${INK}" stroke-width="4"/>`);
}
export function table(y = 1450) { return `<rect x="60" y="${y}" width="960" height="40" rx="14" fill="#a86b3f" stroke="${INK}" stroke-width="8"/><rect x="120" y="${y + 40}" width="30" height="${1920 - y}" fill="#8a552f" stroke="${INK}" stroke-width="6"/><rect x="930" y="${y + 40}" width="30" height="${1920 - y}" fill="#8a552f" stroke="${INK}" stroke-width="6"/>`; }
export function mailbox(x, y, s = 1) { return at(x, y, s, `<rect x="-14" y="0" width="28" height="260" fill="#5a4a3a" stroke="${INK}" stroke-width="6"/><path d="M-110,0 L-110,-110 Q-110,-170 -40,-170 L60,-170 Q110,-170 110,-110 L110,0Z" fill="#3a7bd5" stroke="${INK}" stroke-width="8"/><rect x="80" y="-200" width="14" height="90" fill="#e33" stroke="${INK}" stroke-width="5"/><rect x="60" y="-210" width="50" height="34" fill="#e33" stroke="${INK}" stroke-width="5"/>`); }
export function chip(x, y, txt, col = INK, size = 34) { const w = txt.length * size * 0.62 + 50; return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="${col}"/><text y="12" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="${size}" fill="#fff">${txt}</text></g>`; }
export function timerBadge(x, y, s, secLeft, col = OR) {
  const m = Math.floor(secLeft / 60), sc = String(Math.floor(secLeft % 60)).padStart(2, '0'), a = (1 - (secLeft % 180) / 180) * Math.PI * 2;
  return at(x, y, s, `<circle r="130" fill="#fff" stroke="${INK}" stroke-width="10"/><path d="M0,0 L0,-110 A110,110 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * 110},${-Math.cos(a) * 110}Z" fill="${col}" opacity=".85"/><circle r="70" fill="#fff"/><text y="22" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="58" fill="${INK}">${m}:${sc}</text><rect x="-24" y="-170" width="48" height="34" rx="8" fill="${INK}"/>`);
}
export function speedLines(t, n, col, speed) { let s = ''; for (let i = 0; i < n; i++) { const y = 700 + (i * 137) % 800, x = 1200 - ((t * speed * 900 + i * 260) % 1500); s += `<rect x="${x}" y="${y}" width="${160 + (i % 3) * 60}" height="12" rx="6" fill="${col}" opacity=".55"/>`; } return s; }
