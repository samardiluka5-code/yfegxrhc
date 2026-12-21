# Novi reelsi v2: hook prvi, pa jedna povezana priča

Pravilo:
- Prva rečenica je hook.
- Svaka sljedeća rečenica nastavlja prethodnu.
- Ako glas pročitaš naglas kao jedan odlomak, mora zvučati kao jedna priča.

---

## 1. Ponoć i streak (~20 s)

**Glas:**
> **It's 11:52 PM and you're 340 steps away from losing a 99 day streak.** So you get out of bed and start walking circles around the kitchen. Your dog wakes up and just stares at you. Then your girlfriend walks in and asks what you're doing, but you can't stop, because you still need 120 steps. At 11:59 you finally hit your goal, and the streak turns 100. Worth it.

| s | Glas | Ekran | Kadar |
|---|---|---|---|
| 0–3 | It's 11:52 PM and you're 340 steps away from losing a 99 day streak. | `11:52 PM` / `340 steps from losing a 99 day streak` | Luka u krevetu gleda mobitel [spavaca_soba] + [mob_streak] 99 |
| 3–6 | So you get out of bed and start walking circles around the kitchen. | `Kitchen laps.` | Luka hoda u krug, brojač 340 → 250 |
| 6–8 | Your dog wakes up and just stares at you. | `The dog is confused.` | [pas] + [reakcija_question] |
| 8–12 | Then your girlfriend walks in and asks what you're doing, but you can't stop, because you still need 120 steps. | `"What are you doing?"` / `120 to go` | Ana [ana_cijeli_shock] + oblačić, Luka i dalje hoda |
| 12–16 | At 11:59 you finally hit your goal, and the streak turns 100. | `11:59 PM` / `100 DAY STREAK` | [sat] 11:59, [mob_streak] 99 → 100 + [reakcija_spark] |
| 16–20 | Worth it. | `Every step counts on Steppable` | pravi screenshot app_home |

**Opis:**
```
11:52 PM, 340 steps short, 99 day streak on the line. We've all done the kitchen laps.

Tag the friend who walks circles at midnight 👇

#streak #steps #steppable
```

**Moraš potvrditi:** računa li se streak u Steppableu tek kad dosegneš dnevni cilj? Ako se računa drukčije, mijenjam rečenicu.

---

## 2. Mama u ligi (~20 s)

**Glas:**
> **I invited my mom to my step league for 20 XP, and she's beaten me 4 weeks in a row.** The first week I thought it was luck. But the second week she sent me a screenshot of the league. So the third week I walked to work instead of taking the bus, and she still beat me by 3,000 steps. Now I walk every morning at 6, just to finish second.

| s | Glas | Ekran | Kadar |
|---|---|---|---|
| 0–4 | I invited my mom to my step league for 20 XP, and she's beaten me 4 weeks in a row. | `Invited my mom for +20 XP.` / `She's won 4 weeks in a row.` | Luka [luka_poza_phone] + [mob_liga_tjedan], mama prva |
| 4–6 | The first week I thought it was luck. | `Week 1: "luck"` | Luka [luka_cijeli_smug] |
| 6–9 | But the second week she sent me a screenshot of the league. | `Week 2: 📸` | [mob_chat] screenshot od mame |
| 9–13 | So the third week I walked to work instead of taking the bus, and she still beat me by 3,000 steps. | `Week 3: still lost by 3,000` | Luka hoda [ulica_dan], liga: mama i dalje prva |
| 13–17 | Now I walk every morning at 6, just to finish second. | `6 AM walks. Still #2.` | [ulica_zora] + [sat] 6:00, [luka_cijeli_sad] |
| 17–20 | (kraj) | `Every step counts on Steppable` | pravi screenshot lige, imena mutna |

**Treba novi lik:** mama (oko 58 godina). Mogu je nacrtati u istom stilu.

**Opis:**
```
Invited my mom to the league for +20 XP. Worst decision of my life.

Who in your family would beat you? 👇

#steps #family #steppable
```

---

## 3. Tipovi ljudi u ligi (~22 s)

**Glas:**
> **Every step league has the same 5 people, and you're one of them.** First, there's the one who's always first, because they have a dog. Then there's the one who hasn't moved since Tuesday. Every night at 11:58, the third one starts walking around the kitchen. The fourth one screenshots the league every time they pass someone. And the fifth one installed the app and never opened it again. So which one are you?

| s | Glas | Ekran | Kadar |
|---|---|---|---|
| 0–3 | Every step league has the same 5 people, and you're one of them. | `Every step league has these 5 people` | [mob_liga_tjedan] |
| 3–6 | First, there's the one who's always first, because they have a dog. | `1. Has a dog` | Ana + [pas], liga #1 |
| 6–9 | Then there's the one who hasn't moved since Tuesday. | `2. Hasn't moved since Tuesday` | Luka na kauču [luka_cijeli_sleep], [mob_koraci_0] |
| 9–12 | Every night at 11:58, the third one starts walking around the kitchen. | `3. The 11:58 PM walker` | [sat] 11:58, Luka hoda u krug |
| 12–15 | The fourth one screenshots the league every time they pass someone. | `4. The screenshotter` | [mob_chat] screenshot + [notifikacija] |
| 15–18 | And the fifth one installed the app and never opened it again. | `5. Never opened it` | [mob_prazan_ekran] + [reakcija_zzz] |
| 18–22 | So which one are you? | `Which one are you? 👇` | sva petorica u ligi, zatim app_home |

**Opis:**
```
Every step league has these 5 people. Tag your #2 👇

#steps #friends #steppable
```

---

## 4. Godišnji odmor (~20 s)

**Glas:**
> **On vacation you walk 20,000 steps a day and never notice.** That's because you're exploring, so walking doesn't feel like exercise. But back home, 2,000 steps feels like a lot, because every walk feels like a chore. So the trick is to make walking at home feel like a game again. That's why Steppable turns your steps into XP, levels and a league with your friends.

| s | Glas | Ekran | Kadar |
|---|---|---|---|
| 0–3 | On vacation you walk 20,000 steps a day and never notice. | `Vacation: 20,000 steps` / `and you never noticed` | Luka i Ana na ulici [ulica_dan], [mob_koraci] 20,000 |
| 3–7 | That's because you're exploring, so walking doesn't feel like exercise. | `Exploring ≠ exercise` | hodaju, [reakcija_spark] |
| 7–11 | But back home, 2,000 steps feels like a lot, because every walk feels like a chore. | `Home: 2,000 feels like a lot` | [dnevna_soba_dan_s_kaucem], Luka [luka_cijeli_sad], [mob_koraci] 2,000 |
| 11–15 | So the trick is to make walking at home feel like a game again. | `Make it a game.` | Luka ustaje, [mob_zadatak_gotov] |
| 15–20 | That's why Steppable turns your steps into XP, levels and a league with your friends. | `XP · Levels · League` | [mob_level_up] → app_home |

**Opis:**
```
20,000 steps on vacation, 2,000 at home. Same legs. The difference is it felt like a game.

#walking #steps #steppable
```

---

## Preporuka

- **1 (Ponoć):** odmah, sve slike postoje.
- **3 (Tipovi):** odmah, sve slike postoje.
- **2 (Mama):** treba nacrtati mamu.
- **4 (Odmor):** edukativni, za seriju B.
