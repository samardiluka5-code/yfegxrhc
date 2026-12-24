# Vizualni hook koji krade pažnju + 3 reela (2 svađe oko bivše, 1 natjecanje)

## Kako radi vizualni hook

**Što se događa u prvih 0–1,5 s:**
- Ide **glasna, brza animacija** koja prekida scrollanje.
- Ljudi stanu jer **vide nešto neočekivano**, prije nego što pročitaju tekst.
- Hook tekst (bijelo na crnom) je na ekranu **od prvog kadra**.
- Glas kreće odmah s hookom.

**Pravilo:**
- Animacija ne mora objašnjavati priču, ali mora biti **predmet koji se kasnije pojavi u priči**.
- Tako gledatelj ne osjeća da je prevaren, a priča i dalje ima smisla.

### Biblioteka vizualnih hookova (crtam ih u našem 2D stilu, za višekratnu upotrebu)

| # | Animacija (0–1,5 s) | Zvuk | Dobro za |
|---|---|---|---|
| V1 | **Mobitel pada odozgo i zaustavi se pred kamerom, ekran zasvijetli porukom, sve se trese od vibracije** | bzzz bzzz | svađa, ljubomora, poruke |
| V2 | **Tenisice se zapale i dime se od hodanja** (crtani plamen) | šištanje vatre | pretjerivanje, previše hodanja |
| V3 | **Aerodromska ploča sa slovima koja se vrte (BEACH → MOUNTAINS)** | brzo klepetanje | odluke, oklade, putovanja |
| V4 | **Brojač koraka eksplodira kao slot mašina** (brojke se vrte i stanu) | zveckanje kovanica | brojke, rekordi |
| V5 | **Zum udarac u Anino ljuto lice + staklo puca** | udarac + lomljenje stakla | svađa |
| V6 | **Odbrojavanje 00:59 kao na bombi, crvena svjetla** | tik-tak + alarm | utrka do ponoći |

---

## REEL 1: Svađa oko NJEGOVE bivše (~25 s), **hook 85.7 STRONG**

**Vizualni hook: V1.** Mobitel padne na kauč i zasvijetli obaviješću s inicijalom "M". Sve se trese od vibracije, uz zvuk bzzz.

```
Nobody told you his ex could beat you by 2,000 steps a week.
His phone lights up on the couch.
"Who's M?" "Nobody."
So you open his league. There she is. Number one.
"Why is she still there?" "She walks a lot."
"Fine. So do I."
Sunday, 11:59. You pass her by 14.
He offers to remove her. You say no.
You want to beat her every week.
```

| Vrijeme | Ekran | Kadar |
|---|---|---|
| 0:00 | `HIS EX: +2,000 STEPS A WEEK` | **V1**: mobitel pada i vibrira, banner "M." |
| 0:04 | `His phone lights up.` | [dnevna_soba_noc_s_kaucem], Ana [ana_cijeli_shock] |
| 0:06 | `"Who's M?" / "Nobody."` | dva oblačića, Luka [luka_cijeli_sweat] + [reakcija_sweat] |
| 0:08 | `#1 · HIS EX` | [mob_liga_tjedan], na vrhu "M", **V5** kratko (zum na Anu) |
| 0:11 | `"She walks a lot."` | Luka [luka_cijeli_sad], Ana [ana_cijeli_angry] + [reakcija_anger] |
| 0:14 | `"Fine. So do I."` | Ana izlazi, [ulica_zora] + [ana_hod] |
| 0:16 | `SUN 11:59 · +14` | **V6** odbrojavanje, [konfete] |
| 0:19 | `"Remove her?" "No."` | Ana [ana_cijeli_smug] |
| 0:22 | `Every. Week.` | zatim pravi screenshot lige (imena mutna) |

```
REEL READY
hook:       #3 Nobody Tells You, scored 85.7 STRONG + vizualni hook V1
length:     ~25s across 9 beats
loop:       DA ("beat… week")
humanizer:  0 AI tragova, human score 75.0 PASS
caption:    "His ex was #1 in his league. 'She walks a lot.' Fine. So do I. 👟 Would you remove her or beat her? 👇"
```

**Moraš potvrditi:**
- Šalje li app obavijest kad te netko prestigne u ligi?
- Ako ne šalje, V1 pokazuje da Ana vidi ligu na njegovom ekranu, a ne obavijest.

---

## REEL 2: Svađa oko NJEZINOG bivšeg (~24 s), **hook 81.4 STRONG**

**Vizualni hook: V2.** Lukine tenisice se zapale i dime, a on šepa kroz kadar.

```
Nobody told you her ex walks 21,000 steps a day.
I saw it in her league, right above me.
"Since when do you check his steps?"
"It's my league. I can't not see it."
So on Saturday, I walked 22,000 to beat him.
Two blisters. Still lost by 4,000.
Then she says, "You know he's a mail carrier, right?"
He walks 21,000 a day for a living.
```

| Vrijeme | Ekran | Kadar |
|---|---|---|
| 0:00 | `HER EX: 21,000 STEPS A DAY` | **V2**: [tenisica] u plamenu, dim |
| 0:03 | `Right above me.` | [mob_liga] "J" #1, Luka #2 |
| 0:06 | `"Since when do you check?"` | Luka [luka_cijeli_angry] + [reakcija_anger] |
| 0:08 | `"I can't not see it."` | Ana [ana_cijeli_neutral] |
| 0:11 | `SATURDAY · 22,000` | Luka hoda [planinska_staza] + **V4** brojač |
| 0:14 | `2 blisters. Lost by 4,000.` | Luka [luka_cijeli_sad], [luka_vs_ana] (vs "J") |
| 0:17 | `"He's a mail carrier."` | Ana [ana_cijeli_smug] + oblačić |
| 0:21 | `21,000 steps. For a living.` | Luka [luka_cijeli_shock] + [reakcija_question]; zatim app_home |

```
REEL READY
hook:       #3 Nobody Tells You, scored 81.4 STRONG + vizualni hook V2
length:     ~24s across 8 beats
loop:       DA ("21,000… a day")
humanizer:  0 AI tragova, human score 61.4 REVIEW (kratke replike su namjerne za glas)
caption:    "Her ex walks 21,000 steps a day. So I walked 22,000. Two blisters later: he's a mail carrier. 📬 Tag someone who'd lose to the mailman 👇"
```

**Činjenica:** poštari koji raznose poštu pješice zaista napravi 20.000+ koraka dnevno.

---

## REEL 3: Natjecanje, pobjednik bira godišnji (~24 s), **hook 81.4 STRONG**

**Vizualni hook: V3.** Aerodromska ploča se vrti uz klepetanje i stane na "MOUNTAINS".

```
Nobody told you 11 steps could decide your whole vacation.
Our rule: whoever wins the week picks where we go.
She wants mountains. I want a beach chair.
Sunday, 11:30 PM. I'm 800 ahead.
She puts on her shoes without a word.
11:50. 300 behind.
11:59. She passes me by 11.
So we're going hiking. 20,000 steps a day, the whole vacation.
```

| Vrijeme | Ekran | Kadar |
|---|---|---|
| 0:00 | `11 STEPS DECIDED OUR VACATION` | **V3**: ploča vrti BEACH ↔ MOUNTAINS |
| 0:04 | `Winner picks.` | [mob_liga_tjedan] Friends |
| 0:06 | `Mountains vs beach chair` | split-screen: Ana na [planinska_staza] / Luka na [riva_dan] |
| 0:09 | `SUN 11:30 PM · +800` | [sat], Luka [luka_cijeli_smug] |
| 0:11 | `Shoes on. No words.` | Ana [ana_hod] izlazi, [ulica_noc] |
| 0:13 | `11:50 · −300` | [luka_vs_ana], Luka [luka_cijeli_shock] |
| 0:15 | `11:59 · ANA +11` | **V6** odbrojavanje → [konfete] |
| 0:18 | `20,000 steps a day.` | **V3** ploča stane na MOUNTAINS, Luka s ruksakom [luka_cijeli_sad]; zatim app_home |

```
REEL READY
hook:       #3 Nobody Tells You, scored 81.4 STRONG + vizualni hook V3
length:     ~24s across 8 beats
loop:       DA ("vacation")
humanizer:  0 AI tragova, human score 73.4 REVIEW
caption:    "Winner of the week picks the vacation. I was 800 ahead at 11:30 PM. She won by 11. We're going hiking. 🏔️ Beach or mountains? 👇"
```

---

## Procjena (iz tvojih 23 IG reelova; najbolji: 77% pogledano, 1.627 pregleda)

| | Reel 1 (njegova bivša) | Reel 2 (njezin bivši) | Reel 3 (godišnji) |
|---|---|---|---|
| Hook score (izmjereno) | 85.7 | 81.4 | 81.4 |
| Skip rate (procjena) | 20–27% | 22–29% | 22–28% |
| Pogledano (procjena) | 70–82% | 60–75% | 68–80% |
| Realni pregledi (procjena) | 1.200–3.500 | 900–2.500 | 1.000–3.000 |
| Dobar scenarij | 5.000–15.000 | 3.000–8.000 | 4.000–10.000 |
| Šansa 10K+ | ~1 od 6 | ~1 od 12 | ~1 od 8 |

**Kako sam došao do procjena:**
- Skip rate je niži nego kod prijašnjih ideja jer **vizualni hook** zaustavlja scrollanje prije teksta.
- Uzorak je malen, pa su ovo procjene, a ne obećanje.
- Nakon objave pravu ocjenu dobivamo iz insightsa.

**Preporuka:**
- **Reel 1 prvi:** ljubomora, svađa, utrka do ponoći i mobitel koji vibrira u prvoj sekundi. To je sve što je kod tebe i kod Outstepa radilo, u jednom reelu.
