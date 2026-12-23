# Reel: "Koliko bi stvarno trebao hodati dnevno?" (~26 s)

## Koja animacija

**Naš 2D crtani stil s Lukom i animiranim grafom u istim bojama.**

Za temu s brojkama najbolje radi graf koji se crta uživo. Krivulja raste i onda se izravnava, pa gledatelj sam vidi da korist ne raste beskonačno.

Luka je tu iz dva razloga: da se reel uklopi u seriju, i zato što lice u prvom kadru zadržava ljude bolje od samog grafa.

- **Graf:** tamna kartica s narančastom linijom, a brojka raste zajedno s vrhom linije. To je stil "graph" iz paketa animacija, prilagođen našim bojama.
- **Tekst:** bijela slova na crnoj podlozi, a scena ostaje svijetla.
- **Kraj:** pravi screenshot iz appa.

---

## Cijeli govor: hrvatski, za @steppable.hr

> **Koliko bi stvarno trebao hodati dnevno?** Vjerojatno si čuo da je to 10.000 koraka. Ali taj broj nije došao od liječnika, nego iz imena japanskog pedometra iz 1965. godine. Zato su znanstvenici 2025. spojili desetke studija i pogledali što kažu stvarni podaci. Pokazalo se da je s 7.000 koraka dnevno rizik od prerane smrti gotovo upola manji nego s 2.000. Nakon toga korist i dalje raste, ali puno sporije. Dakle, ne moraš juriti 10.000. Dovoljno je 7.000, ali svaki dan. A Steppable ti broji svaki od njih.

| s | Glas | Ekran | Kadar |
|---|---|---|---|
| 0–3 | Koliko bi stvarno trebao hodati dnevno? | `Koliko koraka dnevno` / `ti STVARNO treba?` | [park_dan], Luka [luka_cijeli_neutral] + [reakcija_question], u ruci [mob_koraci] |
| 3–6 | Vjerojatno si čuo da je to 10.000 koraka. | `10.000?` | velika kartica [brojac_koraka] "10.000", Luka [luka_cijeli_smug] |
| 6–10 | Ali taj broj nije došao od liječnika, nego iz imena japanskog pedometra iz 1965. godine. | `1965 · reklama za pedometar` | kartica "1965", stari pedometar (nova slika), "10.000" se prekriži |
| 10–13 | Zato su znanstvenici 2025. spojili desetke studija i pogledali što kažu stvarni podaci. | `Desetci studija · 2025.` | Luka [luka_cijeli_shock], prazan graf se pojavi (os: koraci 2.000 → 12.000) |
| 13–18 | Pokazalo se da je s 7.000 koraka dnevno rizik od prerane smrti gotovo upola manji nego s 2.000. | `7.000 koraka` / `rizik ~upola manji` | **graf se crta** od 2.000 do 7.000, linija naglo pada, točka na 7.000 svijetli + [reakcija_spark] |
| 18–21 | Nakon toga korist i dalje raste, ali puno sporije. | `Poslije: sve sporije` | linija nastavlja od 7.000 do 12.000 i skoro se izravna |
| 21–24 | Dakle, ne moraš juriti 10.000. Dovoljno je 7.000, ali svaki dan. | `7.000. Svaki dan.` | Luka hoda [luka_hod] na [park_dan], [mob_streak] 1 → 7 |
| 24–26 | A Steppable ti broji svaki od njih. | `Steppable broji svaki korak` | pravi screenshot app_home |

**CTA na zadnjoj kartici:** `Koliko si ti danas prehodao? 👇`

**Opis (IG @steppable.hr):**
```
Koliko koraka dnevno ti stvarno treba? Nije 10.000.

Taj broj dolazi iz imena japanskog pedometra iz 1965. Velika analiza iz 2025. pokazala je da je sa 7.000 koraka dnevno rizik od prerane smrti gotovo upola manji nego s 2.000. Iznad toga korist i dalje raste, ali sporije.

Koliko si ti danas prehodao? 👇

#hodanje #koraci #steppable
```

---

## Ista skripta na engleskom, za @steppable.app (hook 55.8)

> **How many steps should you actually walk a day?** You've probably heard it's 10,000. But that number didn't come from doctors, it came from the name of a Japanese pedometer in 1965. So in 2025, scientists combined dozens of studies to see what the real data says. They found that at 7,000 steps a day, the risk of dying early was almost half of what it was at 2,000. After that, the benefit keeps growing, but much more slowly. So you don't need to chase 10,000. You need 7,000, every day. And Steppable counts every one of them.

Ekran: `How many steps do you ACTUALLY need?` → `10,000?` → `1965 · a pedometer ad` → `Dozens of studies · 2025` → `7,000 steps` / `~half the risk` → `After that: slower` → `7,000. Every day.` → `Every step counts on Steppable`

---

## Činjenice (provjereno i formulirano oprezno)

**1. Porijeklo broja 10.000**
- Japanski pedometar "manpo-kei" (doslovno "mjerač 10.000 koraka") tvrtke Yamasa iz 1965.
- Dobro dokumentirano.

**2. Analiza iz 2025.**
- Izvor: Ding i suradnici, *The Lancet Public Health*, 2025.
- To je meta-analiza 57 studija.
- Nalaz: 7.000 koraka dnevno povezano je s **47% nižim rizikom smrti od svih uzroka** u usporedbi s 2.000 koraka.
- U glasu zato piše "gotovo upola".

**3. Izravnavanje koristi**
- Izvor: Paluch i suradnici, *The Lancet Public Health*, 2022.
- Korist se izravnava oko **6.000–8.000** koraka za osobe starije od 60 godina i oko **8.000–10.000** za mlađe.
- Zato u videu piše "raste, ali puno sporije", a ne "iznad 7.000 nema koristi".

**Što ne tvrdimo:**
- Ne kažemo da je 10.000 loše ni da je štetno.
- Ne dajemo medicinski savjet.
- Studije pokazuju **povezanost** (association), a ne dokazanu uzročnost.

---

## Što treba za izradu

- **Nova slika:** stari pedometar iz 1965. (jednostavan, u našem stilu).
- **Nova animacija:** graf koji se crta.
- **Hrvatska slova (č, ć, š, ž) u videu:** font koji trenutno koristim u animacijama ih nema, pa za hrvatsku verziju moram ubaciti font koji ih ima. To je mala izmjena.
- **Sve ostalo već postoji:** park, Luka, mobitel, streak, brojač, screenshot appa.
- **Glas:** AI glas, sporiji tempo.
  - Na IG-u ručno uključiš oznaku AI.
  - Na TikToku je oznaka automatski uključena.
