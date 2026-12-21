# Reelovi o šetnjama Luke i Ane

Svaki reel počinje hookom, nakon kojeg ide jedna povezana priča.
U zagradama `[...]` su slike iz `steppable-slike`, a **nove** su one iz mapa `setnja_*`.
Na kraju svakog reela ide pravi screenshot iz appa.

| # | Reel | Hook score | Mjesto |
|---|---|---|---|
| 1 | Staza od 2,4 km | **75 STRONG** | planinska staza |
| 2 | Pokvareni lift | 60 OK | stepenice u zgradi |
| 3 | Kafić na 2.400 koraka | 58 OK | ulica + kava |
| 4 | Šetnja po kiši | 48 | kiša + kišobran |
| 5 | Šetnja do mora | 46 | riva u zalazak |

---

## 1. Staza od 2,4 km (~20 s)

> **She said the hike was only 2.4 km, so I didn't bring water.** But the sign didn't say the 2.4 km was all uphill. So by the halfway point I was dying, and she was taking selfies. Then I found out it was 2.4 km just to the top, so the whole hike was twice as long. Two hours, 6,500 steps and zero water later, she hit her goal, and I hit the ground.

| s | Ekran | Kadar |
|---|---|---|
| 0–3 | `"Only 2.4 km."` | **[planinska_staza]** + **[par_hoda_sretni]**, Luka bez boce |
| 3–6 | `All uphill.` | **[scena_staza_par]**, Luka **[par_hoda_on_umoran]** |
| 6–9 | `Me: dying. Her: selfies.` | Luka [luka_cijeli_sad] + [reakcija_sweat], Ana [ana_poza_wave] |
| 9–13 | `2.4 km... to the top.` | izbliza znak "2.4 km", [reakcija_question] |
| 13–17 | `2 hours · 6,500 steps · 0 water` | **[karta_rute]** + **[boca_vode]** prekrižena |
| 17–20 | `She hit her goal. I hit the ground.` | **[cilj_dosegnut]** iznad Ane, Luka leži; zatim app_home |

**Provjera:** 4,8 km je oko 6.500 koraka, a to je realno za 2 sata uzbrdo.

---

## 2. Pokvareni lift (~20 s)

> **Our elevator broke, and my girlfriend jumped to #1 in the step league.** We live on the 4th floor, so every coffee, every package and every trash run became four flights of stairs. I complained every single time, but she just kept climbing. By Friday she had passed all our friends in the weekly league. Now the elevator is fixed, and she still takes the stairs.

| s | Ekran | Kadar |
|---|---|---|
| 0–4 | `Elevator broke.` / `She's #1 now.` | **[stepenice_zgrada]** + [mob_liga] Ana prva |
| 4–8 | `4th floor. Every. Time.` | Ana penje s **[dvije_kave]**, pa s **[vreca_smeca]** |
| 8–11 | `Me: complaining` | Luka [luka_cijeli_angry] + [reakcija_anger] |
| 11–15 | `Friday: #1 in the league` | [mob_liga_tjedan] Ana prestiže sve, **[konfete]** |
| 15–20 | `Fixed. She still takes the stairs.` | Ana [ana_cijeli_smug] na stepenicama; zatim screenshot lige (imena mutna) |

---

## 3. Kafić na 2.400 koraka (~20 s)

> **Her favorite coffee shop is 2,400 steps away, and that's not a coincidence.** Every morning she says "let's grab a coffee", so we walk there together. It's 2,400 there and 2,400 back, which is 4,800 steps before 10 AM. So by the time I wake up properly, she's almost hit her goal. I thought she just loved the coffee, but she picked the shop because of the distance.

| s | Ekran | Kadar |
|---|---|---|
| 0–3 | `Her coffee shop: 2,400 steps away` / `Not a coincidence.` | [ulica_dan] + **[dvije_kave]** |
| 3–7 | `"Let's grab a coffee."` | **[par_hoda_sretni]** + **[tragovi_stopala]** |
| 7–11 | `2,400 + 2,400 = 4,800` | **[karta_rute]** (3.4 km / 4,800 steps) |
| 11–15 | `Before 10 AM.` | [sat] 9:50, [mob_koraci] 4,800 od 6,000 |
| 15–20 | `She picked it for the distance.` | Ana [ana_cijeli_smug] + Luka [luka_cijeli_shock]; zatim app_home |

---

## 4. Šetnja po kiši (~20 s)

> **Pouring rain, 800 steps from her goal, and she made me walk with her.** I said we could just skip one day, but she has a 64 day streak. So we shared one umbrella, and she held it over herself the whole time. At her front door her phone said goal reached, and the streak turned 65. She kept her streak, and I kept a cold.

| s | Ekran | Kadar |
|---|---|---|
| 0–4 | `Pouring rain.` / `800 steps from her goal.` | **[ulica_kisa]** + [mob_koraci] 5,200 od 6,000 |
| 4–8 | `"Skip one day?"` / `64 day streak.` | Luka oblačić, [mob_streak] 64 |
| 8–12 | `One umbrella.` | **[scena_kisa_par]**, kišobran pomaknut prema Ani, Luka mokar + [reakcija_sweat] |
| 12–16 | `Goal reached · 65 days` | **[cilj_dosegnut]** + [mob_streak] 65 |
| 16–20 | `She kept her streak. I kept a cold.` | Luka [luka_cijeli_sad] mokar; zatim app_home |

**Moraš potvrditi:** računa li se streak kad dosegneš dnevni cilj?

---

## 5. Šetnja do mora (~20 s)

> **Every night at 8 we walk to the sea, and it started with a fight.** We were yelling about something stupid, so she said "let's just go for a walk". By the time we reached the sea, neither of us remembered what the fight was about. So we did it again the next night, and the night after that. Now it's every night, and it even counts as our Evening Stroll.

| s | Ekran | Kadar |
|---|---|---|
| 0–4 | `Every night at 8.` / `It started with a fight.` | **[riva_zalazak]** + [sat] 8:00 |
| 4–8 | `"Let's just go for a walk."` | [dnevna_soba_noc], Ana [ana_cijeli_angry], Luka [luka_cijeli_angry] |
| 8–12 | `Forgot what the fight was about.` | **[scena_riva_zalazak_par]** + **[srca_niz]** |
| 12–16 | `Next night. And the next.` | **[luka_hod_01–08]** + **[ana_hod_01–08]** frameovi |
| 16–20 | `Evening Stroll ✅` | [mob_zadatak_gotov] (Evening Stroll, +30); zatim app_tasks |

---

## Nove slike (65 komada, stare su ostale iste)

- **setnja_frameovi:** 24 slike, po 8 frameova hoda za Luku, za Anu i za Luku sa psom. Kad se slože jedan za drugim, likovi hodaju.
- **setnja_par:** 4 slike, Luka i Ana hodaju zajedno (sretni, ona ljuta, on umoran, pod kišobranom).
- **setnja_pozadine:** 12 slika:
  - park (dan, večer, kiša)
  - riva (dan, zalazak)
  - planinska staza
  - kuhinja (dan, noć)
  - trgovački centar
  - stepenice u zgradi
  - ulica po kiši
  - proziran sloj kiše
- **setnja_rekviziti:** 19 slika:
  - drvo, klupa, ulična lampa, kišobran
  - tragovi stopala, dvije kave, vreća smeća, torba za teretanu, boca vode, tenisica
  - karta rute (km, koraci, min)
  - vrijeme: sunce, oblak, kiša, mjesec
  - konfete, niz srca
  - "GOAL REACHED"
  - Luka VS Ana
- **setnja_scene:** 6 gotovih kadrova:
  - par u parku
  - par na rivi u zalazak
  - par na planinskoj stazi
  - Luka hoda po kuhinji
  - par u trgovačkom centru
  - par po kiši
