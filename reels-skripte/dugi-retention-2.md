# 2 reela napravljena za dug retention

## Što kažu tvoje prave brojke (IG, Zernio)

| Reel | Hook score | Dužina | Prosjek gledanja | % pogledano | Pregledi |
|---|---|---|---|---|---|
| "Your girlfriend is 40 steps behind… week ends in 10 minutes" | 50.7 | 24 s | **18,5 s** | **77%** | 1.627 |
| "She says it's not a competition…" | – | 20 s | 12,3 s | 61% | 1.501 |
| "Didn't care… until I added him to my league" | 44.2 | 24 s | 13,0 s | 54% | 1.537 |
| "Beat me by 12 steps" | 55.0 | 31 s | 15,7 s | 51% | 287 |
| "9,000 steps before 7 AM" (beba) | 62.6 | 21 s | 5,7 s | 27% | 134 |
| Reklama za app "7,421 steps today…" | – | 11 s | 3,7 s | 34% | 358 |

**Zaključak:**
- Retention ne ovisi o hook scoreu, nego o **obliku priče**.
  - Najdulje gledan reel ima hook score samo 50.7.
  - "Beba" ima 62.6, a ljudi su otišli nakon 5 sekundi.
- Ljudi ostaju do kraja kad je **utrka sa satom koji otkucava, a ishod se sazna tek u zadnjoj sekundi**.
- Oba nova reela zato imaju:
  1. Ulog u hooku (suđe, večere).
  2. Točno vrijeme koje odbrojava (11:55 → 11:58 → 11:59).
  3. Brojke koje se mijenjaju svakih 1–2 s.
  4. Rasplet tek u zadnjem kadru.
  5. Loop: zadnja rečenica ponavlja riječ iz hooka.

---

## REEL E: 300 koraka = 30 dana suđa (~25 s), **hook 100 STRONG**

```
Nobody told you 300 steps could cost you 30 days of dishes.
Our rule: last place in the league does the dishes. For a month.
Sunday, 11:45 PM. I'm 300 ahead.
So she grabs the leash. "Walking the dog."
The dog is asleep on the couch.
She goes anyway.
11:55. She's 120 behind.
11:58. Only 40.
11:59. She walks in, ahead by 2.
30 days of dishes. For me.
```

| Vrijeme | Ekran | Kadar |
|---|---|---|
| 0:00 | `300 STEPS = 30 DAYS OF DISHES` | [kuhinja_noc], hrpa suđa, Luka [luka_cijeli_smug] |
| 0:04 | `Last place = dishes` | [mob_liga_tjedan] Friends, Luka #1, Ana #2 |
| 0:08 | `SUN 11:45 PM · +300` | [sat] 11:45 + [luka_vs_ana] |
| 0:11 | `"Walking the dog."` | Ana uzme povodac, oblačić |
| 0:14 | `The dog: asleep.` | [pas] spava na kauču + [reakcija_zzz] |
| 0:16 | `She goes anyway.` | Ana [ana_hod] izlazi na [ulica_noc] sama s povodcem |
| 0:17 | `11:55 · −120` | [sat] + [luka_vs_ana], razlika se smanjuje |
| 0:19 | `11:58 · −40` | Luka [luka_cijeli_shock] + [reakcija_sweat] |
| 0:21 | `11:59 · ANA +2` | vrata se otvore, Ana [ana_cijeli_smug] + [konfete] |
| 0:24 | `30 days. Dishes.` | Luka pere suđe [luka_cijeli_sad]; zatim pravi screenshot lige (imena mutna) |

```
REEL READY
hook:       #3 Nobody Tells You, scored 100.0 STRONG
length:     ~25s across 10 beats at 165 wpm
loop:       DA ("30 days of dishes")
beats.py:   hook se izgovara 4.4s (kartica je na ekranu od prvog kadra), drugi kadar 4.4s
humanizer:  0 AI tragova, human score 88.9 PASS
caption:    "300 steps ahead at 11:45 PM. Loser does the dishes for a month. Then she 'walked the dog' 🐕 Tag your rival 👇"
```

**Procjena retentiona:**
- Ovo je ista struktura kao tvoj najbolji reel (77%), uz više promjena brojki.
- Prosjek gledanja oko **16–19 s od 25 s** (65–78%).
- Skip rate oko **25–31%**.

**Procjena viralnosti:**
- Realno **800–2.500** pregleda, odnosno oko 1–1,5x tvog najboljeg.
- Dobar scenarij **3.000–8.000**: ljudi tagaju partnera, jer "loser does dishes" je dogovor koji svi znaju.

---

## REEL F: 4.000 koraka do ponoći = 3 večere (~23 s), **hook 83.0 STRONG**

```
Nobody told me 4,000 steps before midnight would cost me 3 dinners.
9 PM. She's at 11,000 and says she'll hit 15,000.
So I bet her 3 dinners she won't.
She puts on her shoes and walks into the rain.
10:30. 13,000.
11:40. 14,600.
11:52. Still 200 short.
11:58. Her phone buzzes. 15K Club.
3 dinners. On me.
```

| Vrijeme | Ekran | Kadar |
|---|---|---|
| 0:00 | `4,000 STEPS BEFORE MIDNIGHT` | [dnevna_soba_noc_s_kaucem] + [mob_koraci] 11,000 |
| 0:04 | `9 PM · 11,000 / 15,000` | [sat] 9:00, Ana [ana_cijeli_smug] |
| 0:08 | `Bet: 3 dinners` | Luka [luka_cijeli_smug] + oblačić "No way" |
| 0:11 | `Into the rain.` | [ulica_kisa] + Ana [ana_hod] + [kisobran] |
| 0:14 | `10:30 · 13,000` | [sat] + [mob_koraci] |
| 0:15 | `11:40 · 14,600` | [park_kisa] |
| 0:17 | `11:52 · −200` | Luka [luka_cijeli_shock] gleda ligu |
| 0:18 | `11:58 · 15K CLUB ✅` | [mob_zadatak_15k] + [konfete] |
| 0:21 | `3 dinners. On me.` | Luka [luka_cijeli_sad], Ana [ana_cijeli_happy]; zatim app_tasks |

```
REEL READY
hook:       #3 Nobody Tells You, scored 83.0 STRONG
length:     ~22.5s across 9 beats at 165 wpm
loop:       DA ("3 dinners")
beats.py:   samo hook traje 4.4s (kartica je na ekranu od prvog kadra)
humanizer:  0 AI tragova, human score 73.7 REVIEW
caption:    "9 PM, 11,000 steps. She said she'd hit 15K. I bet 3 dinners. 11:58 PM: 15K Club. Tag the one who'd do this 👇"
```

**Procjena retentiona:**
- Prosjek gledanja oko **14–17 s od 23 s** (60–75%).
- Skip rate oko **27–33%**.

**Procjena viralnosti:**
- Realno **600–2.000** pregleda.
- Dobar scenarij **2.500–6.000**.

**Stvarna funkcija:** zadatak 15K Club. **Tvoja potvrda:** stiže li obavijest kad ga ispuniš? Ako ne stiže, umjesto "phone buzzes" stavljam "the task turns green".

---

**Napomena:** hook score i tajming su izmjereni alatom. Retention i viralnost su moja procjena na temelju tvojih 6 reelova iz tablice gore. Uzorak je malen, ali obrazac je jasan.
