# Pisa short: playful pizzicato score (D major, A minor for the failures), SFX on picture frames, mix with the voice.
#   python score.py voice.wav words.json out_dir
import json, os, re, sys
import numpy as np
from scipy import signal
from dsp import SR, ns, tt, rng, lp, hp, bp, fades, pan, st, place, read_wav, write_wav, integrated, true_peak, make_ir, convolve_st, dbg
from instruments import m2f, pluck, pad, timpani, glock, cymbal, snare_roll, triangle
from sfx_gen import creak, clink, rattle, whoosh, babble, applause, breeze, stroll_step, hammer_hit

voice_p, words_p, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
D = json.load(open(words_p)); W_ = D["words"]; SN = D["sentences"]
FPS = 30
TOTAL = round(D["duration"] * FPS) + 6
DUR = TOTAL / FPS
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
S = lambda i: SN[i]["start"]
def W(i, text, k=1):
    c = 0
    for w in W_:
        if SN[i]["start"] - 0.01 <= w["start"] < SN[i]["end"] and norm(w["word"]) == norm(text):
            c += 1
            if c == k: return w["start"]
    raise KeyError(text)

N = ns(DUR)
music = np.zeros((2, N)); sfx = np.zeros((2, N))
r = rng(7)
BPM = 112; beat = 60 / BPM

# ---------------- music ----------------
# chord per region: (start_s, end_s, chord midi notes, mood)
regions = [
    (0, S(6), [50, 54, 57], "light"),        # D
    (S(6), S(11), [45, 48, 52], "tense"),    # Am
    (S(11), S(15), [43, 47, 50], "idea"),     # G
    (S(15), S(20), [50, 54, 57], "light"),   # D
    (S(20), DUR, [55, 59, 62], "end"),       # G -> resolve
]
prog = {"light": [[50, 54, 57], [55, 59, 62], [57, 61, 64], [50, 54, 57]],
        "tense": [[45, 48, 52], [41, 45, 48], [40, 44, 47], [45, 48, 52]],
        "idea": [[43, 47, 50], [45, 49, 52], [47, 50, 54], [45, 49, 52]],
        "end": [[55, 59, 62], [57, 61, 64]]}
t = 0.0; bar = 0
while t < DUR - 0.5:
    reg = [g for g in regions if g[0] <= t < g[1]]
    reg = reg[0] if reg else regions[-1]
    mood = reg[3]
    ch = prog[mood][bar % len(prog[mood])]
    # pad under the bar
    place(music, pad([m2f(n - 12) for n in ch], 4 * beat, vel=0.10 if mood != "tense" else 0.13, r=rng(bar)), t)
    for b in range(8):  # eighth-note pizzicato arpeggio
        tb = t + b * beat / 2
        if tb > DUR - 0.3: break
        note = ch[[0, 1, 2, 1, 0, 2, 1, 2][b]] + (12 if b in (2, 5) else 0)
        vel = (0.55 if b % 2 == 0 else 0.35) * (0.8 if mood == "tense" else 1.0)
        place(music, pan(pluck(m2f(note + 12), vel, rng(bar * 8 + b), dur=0.5, bright=0.6), 0.25 if b % 2 else -0.25), tb)
        if b % 4 == 0:
            place(music, pluck(m2f(ch[0] - 12), 0.6, rng(999 + bar), dur=0.9, bright=0.3), tb)
    if mood == "idea" and bar % 2 == 0:
        place(music, pan(glock(m2f(ch[2] + 24), 0.25, rng(bar)), 0.3), t)
    t += 4 * beat; bar += 1
# final resolve: a D-major hit landing on the last frame
end_t = DUR - 0.02
place(music, pluck(m2f(62), 0.8, rng(1), dur=1.0), end_t - 0.6)
music *= np.clip((DUR - np.arange(N) / SR) / 0.03, 0, 1)[None, :]
ir = make_ir(1.1, 3)
music = 0.8 * music + 0.2 * convolve_st(music, ir)[:, :N]

# ---------------- sfx ----------------
def thud(r, f=70, dur=0.35, a=1.0):
    x = tt(dur); y = np.sin(2 * np.pi * f * x * (1 - 0.3 * x)) * np.exp(-x / 0.09) + 0.4 * lp(r.standard_normal(len(x)), 400) * np.exp(-x / 0.05)
    return fades(y * a, 0.001, 0.05)
def rumble(r, dur=1.6, a=1.0):
    n = ns(dur); y = lp(r.standard_normal(n), 120, 4) * 6
    env = np.interp(np.linspace(0, 1, n), [0, 0.08, 0.6, 1], [0, 1, 0.5, 0])
    return y * env * a
def hiss(r, dur, a=0.5):
    n = ns(dur); y = hp(r.standard_normal(n), 2500) * np.interp(np.linspace(0, 1, n), [0, 0.1, 0.85, 1], [0, 1, 1, 0])
    return y * a
def drill(r, dur, a=0.4):
    x = tt(dur); y = np.sign(np.sin(2 * np.pi * 140 * x)) * 0.3 + bp(r.standard_normal(len(x)), 800, 3000) * 0.5
    return lp(y, 2500) * np.interp(x, [0, 0.1, dur - 0.1, dur], [0, 1, 1, 0]) * a

# hook: shovel digs every 20 frames
for k in range(int((S(1) * FPS - 4) // 20)):
    place(sfx, thud(rng(k), 110, 0.2, 0.5), (4 + k * 20 + 8) / FPS)
place(sfx, breeze(S(2) - S(1), rng(3), 0.5) * 0.3, S(1))
place(sfx, rattle(1.0, rng(4)) * 0.9, W(4, "doors"))
place(sfx, thud(rng(5), 55, 0.5, 0.8), W(4, "doors") + 0.6)
for k in range(5): place(sfx, thud(rng(10 + k), 120, 0.18, 0.35), W(6, "dig") + k * 0.33)
place(sfx, creak(1.4, rng(20), 60, 90, scale=0.5) * 0.6, W(6, "leans"))
place(sfx, rumble(rng(21), 1.4, 0.9), W(7, "lurches")); place(sfx, timpani(m2f(38), 0.8, rng(22)), W(7, "lurches"))
for k in range(12): place(sfx, thud(rng(30 + k), 90, 0.25, 0.5), W(8, "stack") + k * (S(9) - W(8, "stack") - 0.33) / 13 + 0.2)
place(sfx, hiss(rng(40), S(10) - W(9, "freeze"), 0.25), W(9, "freeze"))
place(sfx, rumble(rng(41), 2.2, 1.2), W(10, "tips")); place(sfx, creak(1.8, rng(42), 50, 80, scale=0.45) * 0.7, W(10, "tips")); place(sfx, timpani(m2f(33), 1.0, rng(43)), W(10, "tips"))
place(sfx, glock(m2f(86), 0.4, rng(44)), W(11, "engineer"))
place(sfx, whoosh(0.5, rng(45)) * 0.5, W(13, "high") - 0.25)
place(sfx, drill(rng(46), S(15) - W(14, "drills"), 0.22), W(14, "drills"))
place(sfx, creak(2.0, rng(47), 40, 60, scale=0.4) * 0.5, S(16) + 0.3)
for k in range(9): place(sfx, thud(rng(50 + k), 150, 0.15, 0.35), S(17) + k * 50 / 9 / FPS)
place(sfx, creak(0.6, rng(60), 160, 120, scale=1.2) * 0.4, W(18, "open"))
place(sfx, applause(S(19) - W(18, "open") + 0.5, rng(61)) * 0.5, W(18, "open") + 0.2)
place(sfx, whoosh(0.4, rng(62)) * 0.4, W(19, "stop"))

# ---------------- mix ----------------
v, vsr = read_wav(voice_p)
v = st(v)
if vsr != SR: v = signal.resample_poly(v, SR, vsr, axis=-1)
voice = np.zeros((2, N)); place(voice, v, 0.0)
lv = integrated(voice)
voice *= dbg(-16 - lv)
m_l = integrated(music); music *= dbg(-28 + 3 - m_l)          # music bed, +3 dB house rule
s_peak = np.abs(sfx).max() + 1e-9; sfx *= dbg(-12 - 6) / s_peak  # SFX, -6 dB house rule
# duck music under the voice a little
env = np.abs(voice).max(0); env = lp(env, 4) ; env = np.clip(env / (env.max() + 1e-9) * 3, 0, 1)
music *= (1 - 0.3 * env)[None, :]
mix = voice + music + sfx
pk = true_peak(mix)
if pk > -1: mix *= dbg(-1 - pk)
write_wav(f"{out}/mix.wav", mix); write_wav(f"{out}/music.wav", music); write_wav(f"{out}/sfx.wav", sfx); write_wav(f"{out}/voice.wav", voice)
print("LUFS mix", round(integrated(mix), 1), "peak", round(true_peak(mix), 1), "dur", DUR)
