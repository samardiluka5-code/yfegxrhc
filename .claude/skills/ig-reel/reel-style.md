# Steppable reel style (approved by user 2026-12-20: "napokon nesto bolji, zelim da se toga drzis")

Reference reels: "How your phone counts steps" and "3 min fast, 3 min slow" (zach-3d engine, $SP/r5, $SP/r6).

Rules for every future reel:
1. ONE idea per reel, told in a straight line A -> B -> C. No metaphors, no jumps.
2. Educational: the viewer learns one real, checkable fact (cite the source in the caption). Steppable comes only at the end.
3. Every shot literally shows what the voice says at that moment (voice says "up" -> phone moves up + UP arrow lights).
4. Persistent scene tag pill at the top of every shot naming what we're looking at ("1 BOUNCE = 1 SPIKE", "GROUP B: FAST", "THE RESULTS").
5. Big in-scene labels/counters/charts carry the numbers (counter 7,996 -> 8,000; timer FAST 3:00; plan board; A vs B bars). Never invented numbers.
6. One recurring character; same look throughout.
7. Voice slower (Kokoro am_michael speed 1.12), short sentences, ~35-38 s, 9-11 lines.
8. Hook scored 75+ with hookscore.py; captions 1-3 words, burned in.
9. End on a REAL Steppable screenshot with a highlight ring on the relevant part (Home step ring, Tasks row, League with other names blurred).
10. Caption: concrete facts + source, one CTA, search terms, 3 hashtags; run caption.py + detect.py.

## Visual style for text (reference added by user 2026-12-20: refs/text-style-ref.png)
User clarification: ONLY the text gets a black background. The scene itself stays as before
(bright, colourful 3D like the approved reels). Do NOT make the whole screen dark.

- **Text boxes:** all on-screen text is WHITE letters on a BLACK box (#000 to #111, rounded corners, little padding). This applies to:
  - titles/captions,
  - the headline,
  - scene tags,
  - in-scene labels and counters.
  No coloured text boxes for the main text.
- **Headline (top):** big, bold, UPPERCASE, white on black box, 1-2 lines, centred, inside the safe zone (y > 230 px on 1080x1920). It states the idea of the current part and stays up for the whole section.
- **Karaoke captions (lower third, above y = 1440):** 1-3 words at a time, bold, white on a black rounded box. The word being spoken can be inverted (white box with black text) to show where the voice is. Synced word by word.
- **Object tags:** small black pills with a thin white outline and white UPPERCASE text, pinned to the object they name.
- **Numbered steps:** black circles with white numbers (1, 2, 3); the active one is highlighted.
- **Accent:** Steppable orange (#f26b1d) only for a thin outline/underline or the highlighted word, never as the text background for normal text.
- **Rules:**
  - Always maximum contrast: white on black.
  - Everything the voice names is labelled.
  - At most one headline, one caption line and 1-2 tags on screen at once.
  - Keep everything inside the safe zone, and keep the right 230 px clear.

## Hook first, then one connected story (user rule, 2026-12-21)
- The HOOK is the very first sentence of the voiceover and the first card on screen. No intro, no setup before it.
- Every next sentence must continue the one before it (so / because / then / but / that is why). If you read the voiceover out loud as one paragraph, it must sound like one story, not a list of separate lines.
- Test before showing the user: cover the hook and read sentence 2. If it does not obviously follow from the hook, rewrite it.
- Never jump between topics or scenes without a link word or a clear cause.

## Hookovi: bez ponavljanja formule
- NE počinjati svaki reel s "Nobody told you". Svaki reel mora imati drugačiji oblik hooka (izjava, citat, priznanje, pitanje...).
- Hook score iz alata je samo pomoć, ne cilj. Važnije: je li priča jasna i zanimljiva (tvoj najgledaniji reel imao je score 50.7).
- Prva 1-2 s: vizualni hook (vizualni-hookovi/V1-V6) + tekst hooka od prvog kadra.

## Skripta mora teći kao govor, ne kao robot (VAŽNO)
- Rečenice NE smiju biti odvojene kratke izjave ("Researchers tested it. Fast means... Slow means...").
- Svaka rečenica se veže na prethodnu: because, so, and, but, then, when, after that.
- Hook odmah objašnjava ZAŠTO: "Stop walking at one speed, because scientists in Japan found a better way." a ne "Don't walk at one speed." pa nova odvojena rečenica.
- Test: pročitaj naglas. Ako zvuči kao popis, a ne kao da prijatelju nešto objašnjavaš, prepiši.
- Kratke rečenice samo za naglasak (npr. "No workout."), nikad cijela skripta.
