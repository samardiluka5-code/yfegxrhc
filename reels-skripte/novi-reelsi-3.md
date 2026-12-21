# 3 nova reela: skripte

Svaki reel ima jednu jasnu priču od hooka do kraja, a svaki kadar pokazuje točno ono što glas govori.
Tekst je bijeli na crnoj podlozi, a scena ostaje svijetla.
Glas i tekst na ekranu su na engleskom jer je to za @steppable.app. Mogu napraviti i hrvatsku verziju za @steppable.hr.
U zagradi `[...]` piše koja slika iz paketa `steppable-slike` se koristi.

| # | Reel | Tema | Hook score |
|---|------|------|-----------|
| 1 | 10,000 koraka je reklama | općenito, edukativno | **81.4 STRONG** |
| 2 | 9,000 koraka dok je "spavao" | par, toplo, iznenađenje | 62.6 OK |
| 3 | 2 sata u teretani, 312 koraka | par, smiješno, uči kako app broji | 55.8 OK |

---

## REEL 1: "10,000 koraka je marketing" (~24 s)

**Hook (glas):** "Nobody told you 10,000 steps was a marketing number."
**Hook (ekran):** `10,000 STEPS` / `was a marketing number`

**Logika priče:** svi misle da je 10,000 znanstveno pravilo → zapravo dolazi iz japanske reklame za pedometar iz 1965. → istraživanja kažu da najveći dio koristi dolazi već oko 7,000 → poanta: hodaj svaki dan, ne juri savršen broj → Steppable.

| Vrijeme | Glas | Na ekranu | Slika |
|---|---|---|---|
| 0–3 s | Nobody told you 10,000 steps was a marketing number. | `10,000 STEPS` / `was a marketing number` | [mob_koraci_6000_cilj] s brojem 10,000 koji se trese, [reakcija_question] |
| 3–7 s | In 1965, a Japanese company sold a pedometer called "manpo-kei". | `1965` / `"manpo-kei"` | [ulica_dan] u sepia tonu, kartica "1965" |
| 7–10 s | It literally means "10,000 steps meter". | `manpo-kei = "10,000 steps meter"` | velika kartica [brojac_koraka] "10,000 / STEPS METER" |
| 10–13 s | The number stuck because it was round and easy to remember. | `Round. Easy. Catchy.` | Luka [luka_cijeli_smug] |
| 13–17 s | Newer studies find most of the benefit shows up around 7,000 steps a day. | `Most of the benefit: ~7,000` | [mob_koraci_2400] koji raste do 7,000, [reakcija_spark] |
| 17–20 s | So don't quit because you missed 10,000. Walk every day. | `Don't chase 10,000.` / `Walk every day.` | Luka hoda [ulica_zora], [mob_streak_1] → 2 → 3 |
| 20–24 s | Steppable counts every step and keeps your streak going. | `Every step counts on Steppable` | **pravi screenshot app_home** |

**CTA (zadnja kartica):** `How many steps did you do today? 👇`

**Opis:**
```
10,000 steps was never a medical rule. It started as the name of a 1965 pedometer from Japan: "manpo-kei", the 10,000 steps meter.

Newer research finds most of the health benefit shows up around 7,000 steps a day. So a 6K day isn't a failed day.

Walk daily, keep the streak, let Steppable count it.

How many steps did you do today?

#steps #walking #steppable
```

**Provjera činjenica prije objave:**
- Manpo-kei je pedometar tvrtke Yamasa iz 1965. Ime znači "mjerač 10,000 koraka". Ovo je dobro poznato.
- Za tvrdnju "oko 7,000" postoje dva izvora: meta-analiza u *Lancet Public Health* iz 2025. (Ding i suradnici) i studija Lee i suradnici u *JAMA Internal Medicine* iz 2019., gdje se korist kod starijih žena izravnava oko 7,500.
- Zato u videu piše "most of the benefit" (najveći dio koristi), a ne "10,000 je beskorisno".

---

## REEL 2: "9,000 koraka dok je spavao" (~24 s)

**Hook (glas):** "9,000 steps before 7 AM. He swears he slept all night."
**Hook (ekran):** `9,000 steps before 7 AM` / `He swears he slept all night.`

**Logika priče:** jutro, Ana vidi u ligi da Luka ima 9,000 koraka prije 7 → on kaže da je spavao → flashback u 3 ujutro: beba plače, Luka ustaje da Ana može spavati i satima hoda s bebom po stanu → ujutro je bio preumoran da se sjeti → "He walked 9,000 steps so you could sleep."

**Treba nacrtati jednu novu sliku: bebu u dekici.** Ostalo već postoji.

| Vrijeme | Glas | Na ekranu | Slika |
|---|---|---|---|
| 0–3 s | 9,000 steps before 7 AM. He swears he slept all night. | hook kartica | [dnevna_soba_dan], Ana [ana_cijeli_shock] + [mob_liga] Daily: Luka 9,000 |
| 3–6 s | She asks him. He says he never got up. | `"I slept all night."` | Luka [luka_cijeli_sleep] s kavom, oblačić "I slept all night" |
| 6–9 s | So she checks the clock on his steps. They started at 3 AM. | `3:00 AM` | [sat] na 3:00, [reakcija_question] |
| 9–13 s | At 3 AM, the baby woke up crying. | `3:00 AM` | [spavaca_soba], Ana spava [ana_glava_sleep], beba plače |
| 13–17 s | He picked her up so you could sleep. And walked. And walked. | `And walked. And walked.` | [dnevna_soba_noc], Luka hoda u krug s bebom, brojač raste |
| 17–20 s | Circles around the living room until 6:40. | `6:40 AM` / `9,000 steps` | [sat] 6:40, [brojac_koraka] "9,000" |
| 20–22 s | He doesn't remember. His phone does. | `His phone remembers.` | Ana [ana_cijeli_happy] + [reakcija_heart] |
| 22–24 s | Every step counts on Steppable. | `Every step counts on Steppable` | **pravi screenshot app_home** |

**CTA:** `Tag the one who does the night shift 👇`

**Opis:**
```
9,000 steps before 7 AM and he swears he slept all night.

He did not. The baby woke up at 3 and he walked circles in the living room until she fell asleep. He doesn't remember it. His phone does.

Tag the one who does the night shift.

#newparents #steps #steppable
```

**Napomena:**
- 9,000 koraka je oko 6–7 km, a to je otprilike 1,5–2 sata hodanja. Od 3:00 do 6:40 to je realno.
- U appu je Daily liga s tabom Friends, što je stvarna funkcija.
- U appu se ne vidi "kad su koraci počeli" (sat po sat)? **Ovo moraš potvrditi.**
  - Ako se to ne vidi, kadar 6–9 s mijenjam u: "Her phone has 0 steps. His has 9,000."

---

## REEL 3: "2 sata u teretani, 312 koraka" (~22 s)

**Hook (glas):** "312 steps all day. He told you he spent 2 hours at the gym."
**Hook (ekran):** `312 steps all day.` / `"2 hours at the gym."`

**Logika priče:** Ana vidi u ligi da Luka ima 312 koraka → misli da laže → Luka dolazi znojan s torbom za teretanu → twist: mobitel mu je 2 sata bio u ormariću → **koraci se broje samo ako je mobitel na tebi** (to je i pouka) → na putu kući s mobitelom u džepu skupi korake.

| Vrijeme | Glas | Na ekranu | Slika |
|---|---|---|---|
| 0–3 s | 312 steps all day. He told you he spent 2 hours at the gym. | hook kartica | [dnevna_soba_noc_s_kaucem], Ana [ana_poza_phone] + [mob_liga_luka_zadnji] |
| 3–6 s | She already has the text ready. | `"Gym? Really?"` | [mob_chat], Ana [ana_cijeli_angry] + [reakcija_anger] |
| 6–9 s | Then he walks in. Sweaty. Gym bag. | `Sweaty. Gym bag.` | Luka [luka_cijeli_happy] + [reakcija_sweat] |
| 9–13 s | His phone was in the locker. For 2 hours. | `Phone in the locker.` / `2 hours.` | [mob_prazan_ekran] u ormariću, [sat] |
| 13–17 s | Your phone only counts steps when it moves with you. | `No phone = no steps` | mobitel u džepu + koraci koji rastu |
| 17–19 s | So he walked home with it in his pocket. | `+2,100 on the way home` | Luka hoda [ulica_noc] + [brojac_koraka] |
| 19–22 s | Every step counts on Steppable. If your phone is on you. | `Every step counts on Steppable` | **pravi screenshot app_home** |

**CTA:** `Where's your phone at the gym? 👇`

**Opis:**
```
312 steps all day and he said he spent 2 hours at the gym.

He did. His phone was in the locker. Your phone only counts steps when it moves with you, so a locker, a desk or a charger means zero.

Where's your phone at the gym?

#gym #steps #steppable
```

**Napomena:**
- Činjenica je točna: mobitel broji korake akcelerometrom, pa ako miruje u ormariću, nema koraka.
- Ne spominjem Apple Watch jer nisam provjerio sinkronizira li Steppable korake sa satom.

---

## Moja preporuka

Počni s **Reelom 1**. Ima najjači hook (81), ne treba nova slika i odmah je spreman za izradu.
Zatim Reel 2 jer je najtopliji i ljudi će ga dijeliti i tagati, a onda Reel 3.
