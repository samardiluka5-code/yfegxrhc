# Scenarij s animacijom: L1 (japanski hod) i L2 (ne sjedaj nakon večere)

**U ovoj mapi:**
- `L1-animatik.mp4` i `L2-animatik.mp4`: cijela animacija s tekstom na ekranu, glazbom i efektima. **Bez glasa.** Tajming je namješten na glas od 165 riječi u minuti.
- `L1-storyboard.png` i `L2-storyboard.png`: ključni kadrovi s vremenom.
- `izvor/`: kod animacije (`edu_kit.js`, `l1.js`, `l2.js`). Svaki kadar se može promijeniti i ponovno renderirati.

**Kako napraviti finalni video:**
1. Snimi glas ili ga napravi AI glasom, po tekstu ispod.
2. Stavi glas preko animatika. Kadrovi se mijenjaju točno kad počinje nova rečenica.
3. Dodaj titlove za govor na dno (y ≈ 1330). Ne stavljaj ih ispod 1440, jer tamo je Instagramovo sučelje.
4. Na kraj ide stvarni screenshot aplikacije (već je u animatiku).

**Stil (prema reel-style pravilima):** bijela slova na crnoj zaobljenoj kutiji, svijetla scena, a hook kartica je na ekranu od prvog kadra.

---

## L2: "Don't sit down after dinner" · 23,6 s · hook 94.8

| # | Vrijeme | Glas (VO) | Tekst na ekranu | Animacija | Zvuk |
|---|---|---|---|---|---|
| 1 | 0:00–3:6 | *Don't sit down after dinner. Walk for 2 minutes instead.* | `DON'T SIT DOWN AFTER DINNER`, a od 2,0 s i `Walk 2 minutes instead` | Noćna dnevna soba. Luka veselo hoda prema kauču (0–0,6 s). **U 0,6 s: STOP.** Bijeli bljesak, staklo "pukne" preko ekrana, kamera se trese 0,4 s, Luka se ukoči šokiran, iskra iznad glave. | whoosh, pa **thump** u 0,6 s |
| 2 | 3:6–6:2 | *After a meal, your blood sugar climbs.* | `After a meal: sugar climbs ↑` | Kuhinja, stol s punim tanjurom. Bijela kartica grafa "iskoči" (pop), crvena crta raste od tanjura prema vrhu (crta se 2 s). | whoosh |
| 3 | 6:2–7:6 | *Sitting lets it climb.* | `Sitting = bigger spike` | Luka sjedi na kauču. Mali graf iznad njega: crvena crta dovrši cijeli skok, s oznakom SITTING. | pop |
| 4 | 7:6–10:2 | *Moving legs burn that sugar right away.* | `Moving legs use the sugar` | Luka hoda u kuhinji. Narančaste "kockice šećera" lete iz zraka u njegove noge, a oko nogu pulsira žuti sjaj. Oznaka `sugar`. | whoosh |
| 5 | 10:2–16:0 | *A 2022 review of 7 studies: 2 to 5 minutes of light walking lowered the spike.* | `2–5 min walk = lower spike`, `2022 review · 7 studies` | Veliki graf "Blood sugar after a meal". Prvo se crta crvena (SITTING), onda zelena, niža (WALK 2–5 MIN). Na kraju iskoči zelena kvačica. | whoosh, **ding** kad se zelena dovrši |
| 6 | 16:0–17:8 | *Not a workout. Just walking.* | `Not a workout. Just walking.` | Dnevna soba po danu. Luka se lagano šeće u plavim papučama. | whoosh |
| 7 | 17:8–18:9 | *Mailbox. Kitchen. Hallway.* | `Mailbox.` → `Kitchen.` → `Hallway.` | **3 brza reza** od po 0,37 s: ulica s poštanskim sandučićem, kuhinja, hodnik. Svaka riječ na ekranu ide točno uz izgovorenu. | pop × 3 |
| 8 | 18:9–21:4 | *So tonight, when the plates are empty, don't sit down after dinner* | `Tonight: plates empty → don't sit down.` | Stol s dva prazna tanjura. Luka sjedi, a u 0,9 s ustane i ode iz kadra. | whoosh |
| 9 | 21:4–23:6 | (glas završava, **loop** u hook) | `Evening Stroll · +30 XP` | **Stvarni screenshot:** Steppable Tasks (Evening Stroll, 500 koraka nakon 20 h). | notif |

**Loop:** zadnja rečenica "…don't sit down after dinner" nema točku, pa kad video krene ispočetka, rečenica se nastavlja u "Don't sit down after dinner. Walk for 2 minutes instead."

**Izvor:** Buffey i sur., *Sports Medicine*, 2022 (pregled 7 studija).

**Opis:** "2 minutes. That's all. Walk after dinner and your blood sugar spike drops (Sports Medicine, 2022). Send this to whoever goes straight to the couch 🛋️ Not medical advice."

---

## L1: "Don't walk at one speed" · 25,2 s · hook 83.2

| # | Vrijeme | Glas (VO) | Tekst na ekranu | Animacija | Zvuk |
|---|---|---|---|---|---|
| 1 | 0:00–4:4 | *Don't walk at one speed. Go 3 minutes fast, 3 minutes slow.* | `3 MIN FAST / 3 MIN SLOW`, oznaka `FAST · 3 MIN` → `SLOW · 3 MIN` | Park. Ana hoda: 0–2,2 s **brzo** (narančaste linije brzine, brzi korak, timer narančast), a 2,2–4,4 s **sporo** (plave linije, spori korak, timer plav). Timer u kutu se vrti. | whoosh, **ding** u 2,2 s (promjena tempa) |
| 2 | 4:4–6:2 | *Researchers in Japan tested it.* | `Tested in Japan`, `Shinshu University · 5 months` | Clipboard sa studijom i japanskom zastavom "iskoči" (pop). | whoosh |
| 3 | 6:2–8:7 | *Fast means breathing hard, short sentences only.* | `FAST = breathing hard` | Ana brzo hoda, kapljica znoja, oblačić "Short… sentences…". | whoosh |
| 4 | 8:7–10:6 | *Slow means an easy stroll.* | `SLOW = easy stroll` | Ana sporo hoda i smiješi se, srce iznad glave. | whoosh |
| 5 | 10:6–14:2 | *Repeat 5 times. That's 30 minutes, 4 days a week.* | `5 rounds = 30 min / 4 days a week` | 10 blokova (narančasti i plavi naizmjence) puni se jedan po jedan, a brojač ide 0 → 30 min. Zatim se upale 4 dana u tjednu (P, S, P, S). | pop |
| 6 | 14:2–20:0 | *After 5 months, they got fitter, with stronger legs and lower blood pressure than steady walkers.* | `After 5 months`, pa redom `Fitter` ✓, `Stronger legs` ✓, `Lower BP` ✓, `vs. steady-pace walkers` | Park pri zalasku, Ana se šeće dolje. Tri reda ikona iskaču točno kad glas izgovori riječ (srce, noga, tlakomjer), svaka sa zelenom kvačicom. | pop × 3 (uz svaku riječ) |
| 7 | 20:0–23:0 | *So tomorrow, set a 3 minute timer, and don't walk at one speed* | `Tomorrow: set a 3-min timer`, `START` | Mobitel izbliza, timer 3:00 iskoči i krene odbrojavati. | whoosh |
| 8 | 23:0–25:2 | (**loop** u hook) | `Track every walk on Steppable` | **Stvarni screenshot:** Steppable Home. | notif |

**Loop:** "…don't walk at one speed" se nastavlja u "Don't walk at one speed. Go 3 minutes fast…"

**Izvor:** Nemoto i sur., *Mayo Clinic Proceedings*, 2007, Shinshu University.

**Opis:** "The Japanese interval walk: 3 min fast, 3 min slow, 5 rounds, 4x a week. Save it for tomorrow's walk ⏱️"

---

## Kako mijenjati animaciju

```bash
# u mapi izvor/ (uz cast.js, assets.js, walk_assets.js iz steppable-slike/_izvor)
node render2d.cjs l2 stills 1,5,9        # pregled kadrova
node render2d.cjs l2 video l2.mp4        # cijeli video
```

Svaki kadar je jedan `if (t < …)` blok u `l1.js` ili `l2.js`. Vremena se mijenjaju tamo, ako glas ispadne brži ili sporiji.
