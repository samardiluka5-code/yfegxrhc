// Timeline of the Pisa short. Every shot starts on its narration line; events land on words.
import WORDS from "../public/words.json";

export const FPS = 30;
type Word = { word: string; start: number; end: number };
type Sent = { text: string; start: number; end: number };
const words = (WORDS as any).words as Word[];
const sents = (WORDS as any).sentences as Sent[];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 3;
export const easeInOut = (u: number) => { const x = clamp01(u); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
/** sentence start frame (0-based line index) */
export const S = (i: number) => (i >= sents.length ? TOTAL : Math.round(sents[i].start * FPS));
/** frame where word `text` (k-th inside line i) starts */
export const W = (i: number, text: string, k = 1) => {
  const s = sents[i];
  let c = 0;
  for (const w of words) {
    if (w.start >= s.start - 0.01 && w.start < s.end && norm(w.word) === norm(text) && ++c === k) return Math.round(w.start * FPS);
  }
  throw new Error(`word ${text} not in line ${i}`);
};
export const VOICE_END = Math.round((WORDS as any).duration * FPS);
export const TOTAL = VOICE_END + 6;
export const NLINES = sents.length;

/** which line is playing at frame f (shots cut 2 frames before each line) */
export const lineAt = (f: number) => {
  let k = 0;
  for (let i = 0; i < sents.length; i++) if (f >= S(i) - 2) k = i;
  return k;
};

/** tower lean in degrees over the film (the hook is "later", during the dig) */
export const tiltAt = (f: number) => {
  const step = (a: number, d: number, f0: number, dur: number) => a + d * easeOut((f - f0) / dur);
  if (f < S(1) - 2) return 6.9;
  let t = 5.5;
  t = step(t, 0.45, W(6, "leans"), 24);
  t = step(t, 0.45, W(7, "lurches"), 8);
  t = step(t, 0.5, W(10, "tips"), 10);
  if (f >= S(15) - 2) t = step(t, -0.5, S(15), S(16) - S(15));
  if (f >= S(16) - 2) t = step(t, -0.8, S(16), S(17) - S(16));
  if (f >= S(17) - 2) t = step(t, -0.4, S(17), 60);
  return t;
};

/** camera shake amplitude at f (lurches) */
export const shakeAt = (f: number) => {
  const pulse = (f0: number, a: number, len: number) => (f >= f0 && f < f0 + len ? a * (1 - (f - f0) / len) : 0);
  return pulse(W(7, "lurches"), 0.6, 20) + pulse(W(10, "tips"), 1.2, 30);
};
