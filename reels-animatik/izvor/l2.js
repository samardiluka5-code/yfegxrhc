// L2: "Don't sit down after dinner. Walk for 2 minutes instead." (~23.3s VO)
import * as K from './edu_kit.js';
const { range, ease, back, pop, top, caption, svg, at, character, livingRoom, couch, couchFront, W, chart, curve, plate, table, mailbox, chip, crack, flash, shakeG, walker, reaction, appEnd, OR, INK } = K;
export const DURATION = 23.6;
export const SFX = [[0, 'whoosh'], [0.6, 'thump'], [3.6, 'whoosh'], [6.2, 'pop'], [7.6, 'whoosh'], [10.2, 'whoosh'], [13.0, 'ding'], [16.0, 'whoosh'], [17.8, 'pop'], [18.2, 'pop'], [18.5, 'pop'], [18.9, 'whoosh'], [21.4, 'notif']];
const spike = x => 0.15 + 0.75 * Math.exp(-((x - 0.35) ** 2) / 0.03);
const lowSpike = x => 0.15 + 0.48 * Math.exp(-((x - 0.33) ** 2) / 0.035);
export function frame(t) {
  let b = '';
  if (t < 3.6) { // S1 hook: Luka heads for the couch, STOP crack
    const lt = t, x = 200 + 260 * ease(range(lt, 0, 0.6));
    const frozen = lt > 0.6;
    let sc = livingRoom({ night: true }) + couch() + walker('luka', x, 1560, 0.95, frozen ? 0 : lt, 1, frozen ? 'shock' : 'happy');
    if (frozen) sc += reaction(x + 150, 760, 'spark', back(range(lt, 0.62, 0.9)) * 1.6, lt) + crack(560, 860, ease(range(lt, 0.6, 0.72)));
    b += shakeG(lt, 0.6, 1.0, 24, sc) + flash(0.6, lt);
    b += top(["DON'T SIT DOWN", 'AFTER DINNER'], 1, 70);
    b += caption('Walk 2 minutes instead', range(lt, 2.0, 2.3));
  } else if (t < 6.2) { // S2 sugar climbs after a meal
    const lt = t - 3.6;
    b += W.kitchen() + table(1500) + plate(540, 1480, 1, false);
    b += chart(540, 900, 880, 620, [{ pts: curve(x => x < 0.45 ? spike(x) : spike(0.45)), col: '#e0483e', k: ease(range(lt, 0.3, 2.2)) }], { k: range(lt, 0, 0.35) });
    b += top('After a meal: sugar climbs ↑', 1, 54);
  } else if (t < 7.6) { // S3 sitting = it keeps climbing
    const lt = t - 6.2;
    b += livingRoom({ night: true }) + couch() + at(540, 1430, 0.85, character('luka', { pose: 'sit', mood: 'neutral' })) + couchFront();
    b += chart(540, 600, 760, 360, [{ pts: curve(spike), col: '#e0483e', k: 0.45 + 0.55 * ease(range(lt, 0, 1.2)), label: 'SITTING' }], { k: 1 });
    b += top('Sitting = bigger spike', 1, 58);
  } else if (t < 10.2) { // S4 legs move -> muscles use sugar
    const lt = t - 7.6;
    b += W.kitchen();
    const x = 540;
    for (let i = 0; i < 14; i++) { const p = ((lt * 0.9 + i / 14) % 1); const sx = 160 + (i * 97) % 760, sy = 620 + (i * 53) % 300; b += `<circle cx="${sx + (x - sx) * ease(p)}" cy="${sy + (1350 - sy) * ease(p)}" r="${16 * (1 - p) + 6}" fill="${OR}" stroke="${INK}" stroke-width="3" opacity="${1 - p * 0.6}"/>`; }
    b += `<ellipse cx="${x}" cy="1400" rx="170" ry="190" fill="#ffc24a" opacity="${0.35 + 0.15 * Math.sin(lt * 10)}"/>`;
    b += walker('luka', x, 1640, 1.0, lt, 1.2, 'happy');
    b += K.textBox(840, 1050, 'sugar', { size: 40, k: pop(lt, 0.3) });
    b += top('Moving legs use the sugar', 1, 56);
  } else if (t < 16.0) { // S5 the study: sitting vs 2-5 min walk
    const lt = t - 10.2;
    b += `<rect width="1080" height="1920" fill="#fff4e8"/>`;
    b += chart(540, 960, 940, 760, [
      { pts: curve(spike), col: '#e0483e', k: ease(range(lt, 0.4, 2.0)), label: 'SITTING' },
      { pts: curve(lowSpike), col: '#2fae66', k: ease(range(lt, 2.2, 3.8)), label: 'WALK 2–5 MIN', dx: 150, dy: 70 }], { title: 'Blood sugar after a meal', xlab: 'time →', k: range(lt, 0, 0.35) });
    b += chip(540, 1460, '2022 review · 7 studies', INK, 36);
    if (lt > 3.8) b += at(880, 1460, 0.8 * back(range(lt, 3.8, 4.2)), `<circle r="70" fill="#2fae66" stroke="${INK}" stroke-width="6"/><path d="M-30,0 L-8,24 L34,-24" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
    b += top('2–5 min walk = lower spike', 1, 56);
  } else if (t < 17.8) { // S6 not a workout: slippers stroll
    const lt = t - 16.0;
    b += livingRoom({ night: false }) + walker('luka', 200 + lt * 250, 1600, 0.95, lt, 0.6, 'happy');
    b += at(240 + lt * 250, 1610, 0.4, `<ellipse rx="120" ry="40" fill="#8fb3e0" stroke="${INK}" stroke-width="8"/>`);
    b += top(['Not a workout.', 'Just walking.'], 1, 62);
  } else if (t < 18.9) { // S7 three quick cuts
    const lt = t - 17.8, i = Math.min(2, Math.floor(lt / 0.37));
    if (i === 0) b += street({ sky: 'dusk' }) + mailbox(760, 1350, 1.2) + walker('luka', 380, 1650, 0.9, lt, 1);
    if (i === 1) b += W.kitchen() + walker('luka', 540, 1650, 0.95, lt, 1, 'happy', true);
    if (i === 2) b += livingRoom({ night: true }) + walker('luka', 540, 1650, 0.95, lt, 1);
    b += top(['Mailbox.', 'Kitchen.', 'Hallway.'][i], 1, 72);
  } else if (t < 21.4) { // S8 empty plates, he gets up
    const lt = t - 18.9;
    b += W.kitchen() + table(1500) + plate(360, 1480, 0.8) + plate(720, 1480, 0.8);
    b += lt < 0.9 ? at(540, 1460, 0.95, character('luka', { pose: 'sit', mood: 'neutral' })) : walker('luka', 540 + (lt - 0.9) * 420, 1640, 0.95, lt, 1, 'happy');
    b += table(1500).replace(/<rect x="120"[^>]*>|<rect x="930"[^>]*>/g, '') + plate(360, 1480, 0.8) + plate(720, 1480, 0.8);
    b += top(['Tonight: plates empty →', "don't sit down."], 1, 56);
  } else { // S9 app end: Evening Stroll task
    const lt = t - 21.4;
    b += appEnd('app_tasks.png', range(lt, 0, 0.5), 'Evening Stroll · +30 XP');
  }
  return svg(b);
}
