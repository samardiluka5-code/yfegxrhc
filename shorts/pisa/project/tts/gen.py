import json, re, numpy as np, soundfile as sf, sys
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
lines = [l.strip() for l in open(sys.argv[1]).read().split("\n")]
start = [i for i,l in enumerate(lines) if l.startswith("Facts:")][0]+1
sents = [l for l in lines[start:] if l]
voice, speed = sys.argv[2], float(sys.argv[3])
sr = 24000; gap = np.zeros(int(0.10*sr), np.float32)
out=[]; words=[]; t=0.0; sent_t=[]
for s in sents:
    a, sr = k.create(s, voice=voice, speed=speed, lang="en-us")
    a = a.astype(np.float32)
    # trim silence
    thr = 0.01; idx = np.where(np.abs(a) > thr)[0]
    a = a[max(0, idx[0]-240): idx[-1]+480]
    d = len(a)/sr
    ws = s.split(); w = np.array([len(re.sub(r'\W','',x))+2 for x in ws], float); w/=w.sum()
    c = t
    for x, f in zip(ws, w):
        words.append({"word": x, "start": round(c,3), "end": round(c+f*d,3)}); c += f*d
    sent_t.append({"text": s, "start": round(t,3), "end": round(t+d,3)})
    out += [a, gap]; t += d + len(gap)/sr
sf.write("voice.wav", np.concatenate(out), sr)
json.dump({"words": words, "sentences": sent_t, "duration": round(t,3)}, open("words.json","w"), indent=1)
print("duration", round(t,2), "words", len(words))
