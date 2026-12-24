# Scenarij s animacijom: L1 (japanski hod) i L2 (ne sjedaj nakon večere)

**Novo u ovoj verziji:** skripte su prepisane tako da rečenice teku kao jedna priča. Svaka rečenica se nastavlja na prethodnu (because, so, and, but, when), a hook odmah kaže zašto.

**U ovoj mapi:**
- `L1-animatik.mp4` (32 s) i `L2-animatik.mp4` (32,4 s): cijela animacija s tekstom na ekranu, glazbom i efektima. **Bez glasa.** Tajming je namješten na glas od 165 riječi u minuti.
- `L1-storyboard.png` i `L2-storyboard.png`: ključni kadrovi s vremenom.
- `izvor/`: kod animacije. Svaki kadar je jedan `if (t < …)` blok.

**Finalni video:**
1. Snimi glas ili ga napravi AI glasom.
2. Stavi glas preko animatika.
3. Dodaj titlove govora na y ≈ 1330.
4. Na kraj ide stvarni screenshot aplikacije (već je u animatiku).

---

## L2: Ne sjedaj nakon večere · 32,4 s

### Glas (čita se kao jedna priča)
```
Don't sit down right after dinner, because 2 minutes of walking changes what your body does with that food.
When you eat, your blood sugar goes up, and on the couch it keeps climbing.
But when you walk, your legs burn that sugar, so the spike gets smaller.
A 2022 review of 7 studies found that even 2 to 5 minutes was enough.
No workout. Just the mailbox, the kitchen, the hallway.
So tonight, when your plate is empty, don't sit down right after dinner
```

### Kadrovi
| # | Vrijeme | Glas | Tekst na ekranu | Animacija | Zvuk |
|---|---|---|---|---|---|
| 1 | 0,0–6,9 | *Don't sit down right after dinner, because 2 minutes of walking changes what your body does with that food.* | `DON'T SIT DOWN AFTER DINNER`, a od 3,0 s i `2 minutes of walking changes it` | Luka ide prema kauču. **U 0,6 s: STOP.** Bljesak, staklo pukne, ekran se trese, Luka se ukoči. | whoosh, **thump** u 0,6 s |
| 2 | 6,9–9,6 | *When you eat, your blood sugar goes up,* | `You eat → blood sugar goes up ↑` | Stol s punim tanjurom, crvena crta na grafu raste. | whoosh |
| 3 | 9,6–12,4 | *…and on the couch it keeps climbing.* | `On the couch, it keeps climbing` | Luka sjedi na kauču, a crta iznad njega dovrši visoki skok (SITTING). | pop |
| 4 | 12,4–17,4 | *But when you walk, your legs burn that sugar, so the spike gets smaller.* | `When you walk, your legs burn that sugar` | Luka hoda, narančaste "kockice šećera" lete u noge, a noge svijetle. | whoosh |
| 5 | 17,4–22,9 | *A 2022 review of 7 studies found that even 2 to 5 minutes was enough.* | `Even 2–5 minutes is enough`, `2022 review · 7 studies` | Graf: prvo crvena crta (sjedenje), pa zelena, niža (hod 2–5 min), na kraju kvačica. | whoosh, **ding** |
| 6 | 22,9–24,4 | *No workout.* | `No workout.` | Šetnja u papučama. | whoosh |
| 7 | 24,4–26,2 | *Just the mailbox, the kitchen, the hallway.* | `Mailbox.` → `Kitchen.` → `Hallway.` | Tri reza od po 0,6 s, svaki točno uz izgovorenu riječ. | pop × 3 |
| 8 | 26,2–30,4 | *So tonight, when your plate is empty, don't sit down right after dinner* | `Tonight, plate empty → don't sit down.` | Prazni tanjuri, a Luka ustane i ode. | whoosh |
| 9 | 30,4–32,4 | (**loop** natrag u hook) | `Evening Stroll · +30 XP` | Stvarni screenshot: Steppable Tasks. | notif |

**Izvor:** Buffey i sur., *Sports Medicine*, 2022.

**Opis:** "2 minutes. That's all. Walk after dinner and your blood sugar spike gets smaller (Sports Medicine, 2022). Send this to whoever goes straight to the couch 🛋️ Not medical advice."

---

## L1: Japanski intervalni hod · 32 s

### Glas (čita se kao jedna priča)
```
Stop walking at one speed, because scientists in Japan found a better way.
They had people walk fast for 3 minutes, then slow for 3 minutes, and repeat it 5 times.
Fast means you're out of breath. Slow means an easy stroll.
After 5 months of doing that 4 days a week, they were fitter than people who walked at one pace, with stronger legs and lower blood pressure.
So tomorrow, set a 3 minute timer, and stop walking at one speed
```

### Kadrovi
| # | Vrijeme | Glas | Tekst na ekranu | Animacija | Zvuk |
|---|---|---|---|---|---|
| 1 | 0,0–2,6 | *Stop walking at one speed,* | `STOP WALKING AT ONE SPEED` | Ana hoda brzo (narančaste linije), pa u 1,3 s uspori (plave linije). | whoosh, **ding** u 1,3 s |
| 2 | 2,6–4,7 | *…because scientists in Japan found a better way.* | `Scientists in Japan found a better way` | Clipboard sa studijom i japanskom zastavom iskoči. | whoosh |
| 3 | 4,7–8,8 | *They had people walk fast for 3 minutes, then slow for 3 minutes,* | `3 minutes fast…` → `…then 3 minutes slow` | Ana brzo hoda s narančastim timerom, a u 6,9 s prijeđe na sporo, s plavim timerom. | whoosh, ding |
| 4 | 8,8–11,3 | *…and repeat it 5 times.* | `…and repeat it 5 times` | 10 blokova se puni naizmjence narančasto i plavo, brojač ide 0 → 30 min. | pop |
| 5 | 11,3–13,3 | *Fast means you're out of breath.* | `Fast = out of breath` | Ana brzo hoda, znoji se, oblačić "Out… of… breath…". | whoosh |
| 6 | 13,3–15,3 | *Slow means an easy stroll.* | `Slow = easy stroll` | Ana sporo hoda, srce iznad glave. | whoosh |
| 7 | 15,3–17,5 | *After 5 months of doing that 4 days a week,* | `4 days a week for 5 months` | Upale se 4 dana u tjednu, a zatim oznaka `× 5 months`. | pop |
| 8 | 17,5–25,1 | *…they were fitter than people who walked at one pace, with stronger legs and lower blood pressure.* | `After 5 months`, pa `Fitter` ✓, `Stronger legs` ✓, `Lower BP` ✓ i `vs. people who walked at one pace` | Ana se šeće pri zalasku. Svaka ikona iskoči točno kad glas izgovori riječ (19,0 / 21,8 / 23,6 s). | pop × 3 |
| 9 | 25,1–29,8 | *So tomorrow, set a 3 minute timer, and stop walking at one speed* | `Tomorrow: set a 3-min timer`, `START` | Mobitel s timerom 3:00 koji krene odbrojavati. | whoosh |
| 10 | 29,8–32,0 | (**loop** natrag u hook) | `Track every walk on Steppable` | Stvarni screenshot: Steppable Home. | notif |

**Izvor:** Nemoto i sur., *Mayo Clinic Proceedings*, 2007, Shinshu University.

**Opis:** "The Japanese interval walk: 3 min fast, 3 min slow, 5 rounds, 4x a week. Save it for tomorrow's walk ⏱️"
