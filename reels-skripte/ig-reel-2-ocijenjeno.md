# 2 nova reela, ocijenjena alatom /ig-reel

Mjerenje:
- **hookscore.py:** 3 hooka po ideji.
- **beats.py:** tajming po sekundama.
- **ig-human:** zvuči li tekst ljudski.

Procjena retentiona i viralnosti temelji se na **pravim brojkama tvojih 23 IG reelova** (17.–22.12.):
- **Medijan:** 287 pregleda.
- **Najbolji:** 1.712 pregleda.
- **6 od 23** prešlo je 1.000 pregleda.
- **Tvoji najbolji** imaju skip rate 22–31% i prosjek gledanja 12–18 s.
- **Prosječni** imaju skip rate oko 40% i oko 9 s gledanja.

---

## REEL B: "Dečko je bio #1, dok nisam kliknula Global" (~18 s), **preporuka**

### Hookovi (hookscore.py)

| Ocjena | Hook |
|---|---|
| **65.8 OK** | My boyfriend was #1 all week, until I tapped Global. (izabran) |
| 35.4 WEAK | Your boyfriend is #1 among his friends, and nowhere in the world. |
| 32.1 WEAK | He bragged about being #1 all week. Then I switched the league to Global. |

### Govor
```
My boyfriend was #1 all week, until I tapped Global.
He'd bragged about it every night at dinner.
He even sent his mom a screenshot.
So on Sunday, I switched Friends to Global.
Out of the whole world?
He wasn't even top 100. Not close.
He hasn't opened Global since.
```

### Tekst na ekranu i kadrovi

| Vrijeme | Ekran | Kadar |
|---|---|---|
| 0:00 | `HE WAS #1 ALL WEEK` | [mob_liga_tjedan] Friends, Luka #1, Luka [luka_cijeli_smug] |
| 0:03.6 | `Every. Night. At dinner.` | stol, Luka priča, Ana [ana_cijeli_neutral] |
| 0:06.5 | `Even sent his mom.` | [mob_chat] "Mom 📸 #1!!" |
| 0:09.1 | `Friends → GLOBAL` | izbliza prst klikne tab Global |
| 0:12.0 | `The whole world?` | lista se vrti prema dolje |
| 0:13.8 | `NOT EVEN TOP 100` | Luka [luka_cijeli_shock], Ana [ana_cijeli_smug] |
| 0:16.4 | `He hasn't opened Global since.` | Luka [luka_cijeli_sad]; zatim pravi screenshot lige (imena mutna) |

```
REEL READY
hook:       #21 Mid-Sentence turn ("…until I tapped Global"), scored 65.8 OK
length:     18.2s across 7 beats at 165 wpm
loop:       DA ("Global" na početku i na kraju)
beats.py:   1 upozorenje: hook traje 3.6s (cilj je 3s); tekst je na ekranu od prvog kadra, pa je prihvatljivo
humanizer:  0 AI tragova (crtice, navodnici, nevidljivi znakovi), human score 46.9 FLAGGED, slabo: burstiness
caption:    "He was #1 all week. Then I tapped Global. Tag the one who needs to see this 👇"
```

**O human scoreu:**
- Ocjena je niska zato što su sve rečenice slične dužine.
- Za glas reela su kratke rečenice namjerne, a provjera ne nalazi nijedan AI trag.
- Ne mijenjam.

### Procjena retentiona (moja procjena, ne mjerenje)
- **Skip rate:** oko **27–34%**. Razlog: drugo lice, twist već u hooku, kratko je.
- **Prosjek gledanja:** oko **10–12 s od 18 s** (55–65%).
- **Loop:** "Global" na kraju vraća na početak, pa očekujem više ponovnih gledanja.

### Procjena viralnosti (moja procjena)
- **Realno:** 400–1.500 pregleda, odnosno 1,5–5x tvog medijana.
- **Dobar scenarij:** 2.000–4.000, ako ga ljudi šalju partneru ("ovo si ti").
- **Šansa za 10.000+:** niska, oko 1 od 20. To je format Outstepovog najboljeg reela (9,4x njihovog medijana).
- **Pouzdanost:** niska. 23 objave na novom profilu su mali uzorak.

**Moraš potvrditi:** ima li Global liga više od 100 korisnika? Ako nema, mijenjam "top 100" u "top 20".

---

## REEL A: "Prije nje 3.000 koraka, sad 9.000" (~25 s)

### Hookovi (hookscore.py)

| Ocjena | Hook |
|---|---|
| **61.6 OK** | Before her, I walked 3,000 steps a day. Now it's 9,000, and I never joined a gym. (izabran) |
| 60.7 OK | You don't need a gym to walk more. You need a girlfriend who hates dinner dates. |
| 50.8 OK | Nobody tells you your step count triples when you start dating someone. |

### Govor
```
Before her, I walked 3,000 steps a day.
Now it's 9,000, and I never joined a gym.
Back then, my steps were couch to fridge.
Then our first date was a 4 km walk.
Neither of us wanted a €60 dinner.
So every date after that? Another walk.
And I always walked her home.
Three months later: 9,000 steps a day.
I didn't need a gym. I needed her.
```

### Tekst na ekranu i kadrovi

| Vrijeme | Ekran | Kadar |
|---|---|---|
| 0:00 | `BEFORE HER: 3,000 STEPS` | Luka sam na kauču [dnevna_soba_noc_s_kaucem], [mob_koraci] 3,000 |
| 0:02.9 | `NOW: 9,000 · NO GYM` | [mob_koraci] 9,000 + [torba_teretana] prekrižena |
| 0:06.2 | `Couch → fridge` | [kuhinja_noc], Luka [luka_hod] do frižidera |
| 0:09.1 | `First date: 4 km walk` | [park_vecer] + [par_hoda_sretni] + [karta_rute] 4 km |
| 0:12.4 | `No €60 dinner.` | [dvije_kave] |
| 0:14.9 | `Every date: a walk` | [riva_zalazak], [scena_kisa_par], brzi rezovi |
| 0:18.2 | `Walked her home.` | [ulica_noc] + [srca_niz] |
| 0:20.4 | `3 MONTHS: 9,000 / DAY` | [mob_streak] + [mob_koraci] 9,000 |
| 0:22.9 | `I needed her.` | Ana [ana_cijeli_happy] + [reakcija_heart]; zatim app_home |

```
REEL READY
hook:       #13 Before And After, scored 61.6 OK
length:     25.1s across 9 beats at 165 wpm
loop:       DA ("her" na početku i na kraju)
beats.py:   čisto, nijedan kadar nije dulji od 4s
humanizer:  0 AI tragova (crtice, navodnici, nevidljivi znakovi), human score 54.0 REVIEW, slabo: burstiness
caption:    "Before her: 3,000 steps. Now: 9,000. Never joined a gym. Send this to the one you walk with 👇"
```

### Procjena retentiona (moja procjena)
- **Skip rate:** oko **30–38%**. Brojka je u prvom kadru, ali hook ima dvije rečenice.
- **Prosjek gledanja:** oko **11–14 s od 25 s** (45–55%). Duži je, pa manje ljudi dođe do kraja.

### Procjena viralnosti (moja procjena)
- **Realno:** 300–1.200 pregleda.
- **Dobar scenarij:** 1.500–3.000, ako ga ljudi pošalju partneru. To je "slatki" format koji se šalje i sprema.
- **Šansa za 10.000+:** niska, oko 1 od 25.
- **Pouzdanost:** niska.

---

## Zaključak
- **Prvo B:** jači hook (65.8), kraći je, ima loop i twist.
- **Onda A:** topliji je, za slanje partneru.

**Obje procjene su moje, ne mjerenje.** Alati mjere hook, tajming i ljudskost teksta, a retention i viralnost procjenjujem iz tvojih dosadašnjih brojki. Nakon objave pravu ocjenu dobivamo iz insightsa (skip rate, prosjek gledanja, slanja).
