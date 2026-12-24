// L1: Japanese interval walking, 3 min fast / 3 min slow (~24.7s VO)
import * as K from './edu_kit.js';
const { range, ease, back, pop, top, caption, svg, at, character, W, chip, walker, reaction, bubble, appEnd, timerBadge, speedLines, phoneClose, OR, INK, FONT } = K;
export const DURATION = 32.0;
export const SFX = [[0, 'whoosh'], [1.3, 'ding'], [2.6, 'whoosh'], [4.7, 'whoosh'], [6.9, 'ding'], [8.8, 'pop'], [11.3, 'whoosh'], [13.3, 'whoosh'], [15.3, 'pop'], [17.5, 'whoosh'], [19.0, 'pop'], [21.8, 'pop'], [23.6, 'pop'], [25.1, 'whoosh'], [29.8, 'notif']];
const BLUE = '#3a8ee0';
function fastSlow(lt, fast, label) {
  let s = W.park() + speedLines(lt, fast ? 9 : 3, fast ? OR : BLUE, fast ? 1.6 : 0.4);
  s += walker('ana', 540, 1640, 1.0, lt, fast ? 1.9 : 0.55, fast ? 'smug' : 'happy');
  s += chip(540, 560, label, fast ? OR : BLUE, 46);
  return s;
}
export function frame(t) {
  let b = '';
  if (t < 2.6) { // S1 hook: fast then slow
    const lt = t, fast = lt < 1.3;
    b += fastSlow(lt, fast, fast ? 'FAST' : 'SLOW');
    b += top(['STOP WALKING', 'AT ONE SPEED'], 1, 74);
  } else if (t < 4.7) { // S2 because scientists in Japan found a better way
    const lt = t - 2.6;
    b += `<rect width="1080" height="1920" fill="#fdf3e7"/>`;
    b += at(540, 1000, back(range(lt, 0, 0.35)), `<rect x="-300" y="-380" width="600" height="760" rx="30" fill="#fff" stroke="${INK}" stroke-width="10"/><rect x="-110" y="-420" width="220" height="80" rx="20" fill="#b9b4bf" stroke="${INK}" stroke-width="8"/>
      <rect x="-230" y="-260" width="460" height="300" rx="16" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cy="-110" r="80" fill="#e0333a"/>
      ${[110, 170, 230, 290].map((y, i) => `<rect x="-230" y="${y}" width="${[460, 380, 420, 300][i]}" height="22" rx="11" fill="#d9d4de"/>`).join('')}`);
    b += chip(540, 1480, 'Shinshu University, Japan', INK, 36);
    b += top(['Scientists in Japan', 'found a better way'], 1, 60);
  } else if (t < 8.8) { // S3 fast 3 min, then slow 3 min
    const lt = t - 4.7, fast = lt < 2.2;
    b += fastSlow(lt, fast, fast ? 'FAST · 3 MIN' : 'SLOW · 3 MIN');
    b += timerBadge(880, 760, 0.8, fast ? 180 - lt * 60 : 180 - (lt - 2.2) * 60, fast ? OR : BLUE);
    b += top(fast ? '3 minutes fast…' : '…then 3 minutes slow', 1, 62);
  } else if (t < 11.3) { // S3b repeat 5 times
    const lt = t - 8.8;
    b += `<rect width="1080" height="1920" fill="#fdf3e7"/>`;
    const fill = ease(range(lt, 0.1, 2.0));
    for (let i = 0; i < 10; i++) { const x = 90 + i * 92, on = fill * 10 > i; b += `<rect x="${x}" y="860" width="82" height="170" rx="16" fill="${on ? (i % 2 ? BLUE : OR) : '#e6e0d8'}" stroke="${INK}" stroke-width="6"/>`; }
    b += `<text x="540" y="1110" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="54" fill="${INK}">${Math.round(fill * 30)} min</text>`;
    b += top('…and repeat it 5 times', 1, 62);
  } else if (t < 13.3) { // S4 fast = out of breath
    const lt = t - 11.3;
    b += fastSlow(lt, true, 'FAST');
    b += reaction(700, 880, 'sweat', back(range(lt, 0.2, 0.5)) * 1.4, lt);
    b += bubble(320, 860, 'Out… of… breath…', back(range(lt, 0.4, 0.7)), { size: 40 });
    b += top('Fast = out of breath', 1, 62);
  } else if (t < 15.3) { // S5 slow = easy stroll
    const lt = t - 13.3;
    b += fastSlow(lt, false, 'SLOW');
    b += reaction(700, 880, 'heart', back(range(lt, 0.2, 0.5)) * 1.3, lt);
    b += top('Slow = easy stroll', 1, 62);
  } else if (t < 17.5) { // S6a 5 months, 4 days a week
    const lt = t - 15.3;
    b += `<rect width="1080" height="1920" fill="#fdf3e7"/>`;
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], on = [0, 2, 4, 5];
    days.forEach((d, i) => { const x = 165 + i * 125, j = on.indexOf(i), k = j < 0 ? 0 : range(lt, 0.2 + j * 0.25, 0.4 + j * 0.25);
      b += `<circle cx="${x}" cy="1000" r="52" fill="${k > 0 ? '#2fae66' : '#fff'}" stroke="${INK}" stroke-width="6"/><text x="${x}" y="1018" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="46" fill="${k > 0 ? '#fff' : INK}">${d}</text>`; });
    b += chip(540, 1180, '× 5 months', OR, 48);
    b += top(['4 days a week', 'for 5 months'], 1, 64);
  } else if (t < 25.1) { // S6b results vs one pace
    const lt = t - 17.5;
    b += W.park({ evening: true }) + walker('ana', 540, 1860, 0.55, lt, 0.9, 'happy');
    const icons = [
      ['Fitter', `<path d="M0,40 C-120,-40 -70,-130 0,-70 C70,-130 120,-40 0,40Z" fill="#e0483e" stroke="${INK}" stroke-width="8"/>`],
      ['Stronger legs', `<path d="M-30,-90 L20,-90 L30,20 L70,40 L70,70 L-40,70Z" fill="#ffc24a" stroke="${INK}" stroke-width="8"/>`],
      ['Lower BP', `<circle r="70" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M0,0 L-40,-35" stroke="#2fae66" stroke-width="12" stroke-linecap="round"/><text y="50" text-anchor="middle" font-family="${FONT}" font-weight="900" font-size="26" fill="${INK}">BP</text>`]];
    const when = [1.5, 4.3, 6.1];
    icons.forEach(([lab, ic], i) => { const k = back(range(lt, when[i], when[i] + 0.35)); if (k <= 0) return;
      const y = 640 + i * 230; b += at(330, y, k, ic) + K.textBox(640, y, lab, { size: 52, k }) + at(880, y, k, `<circle r="40" fill="#2fae66" stroke="${INK}" stroke-width="5"/><path d="M-16,0 L-4,14 L18,-12" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`); });
    b += chip(540, 1240, 'vs. people who walked at one pace', INK, 32);
    b += top('After 5 months', 1, 64);
  } else if (t < 29.8) { // S7 set a 3 min timer
    const lt = t - 25.1;
    b += `<rect width="1080" height="1920" fill="#1d1a24"/>` + phoneClose(540, 1000, 1.15, 'none', { time: '07:30' });
    b += timerBadge(540, 960, 1.2 * back(range(lt, 0.2, 0.5)), 180 - Math.max(0, lt - 0.8) * 20, OR);
    b += K.textBox(540, 1260, 'START', { size: 56, k: pop(lt, 0.6) });
    b += top(['Tomorrow:', 'set a 3-min timer'], 1, 62);
  } else { // S8 app end
    const lt = t - 29.8;
    b += appEnd('app_home.png', range(lt, 0, 0.5), 'Track every walk on Steppable');
  }
  return svg(b);
}
