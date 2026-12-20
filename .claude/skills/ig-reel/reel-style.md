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
Reference: a dark "psychology explainer" reel (black scene, white text). Copy the LOOK, never the video.

- **Background and scene:** near-black to dark grey (#0b0b0d to #1a1a1d), monochrome. Objects are drawn as white or light-grey glowing line art (wireframes, outlines) with soft bloom. The only colour is ONE accent (Steppable orange #f26b1d) used for the main character or the key object. No sky blue, no colourful backgrounds.
- **Headline (top):** big, bold, UPPERCASE, white, 1-2 lines, centred, inside the safe zone (y > 230 px on 1080x1920). Soft white glow. It states the idea of the current part ("SAME PSYCHOLOGY AS CASINOS"). A thin white line under it works as a progress bar for the section. The headline stays up for the whole section, not for one word.
- **Karaoke captions (lower third, above y = 1440):** 1-3 words at a time, bold, lowercase allowed. The word being spoken sits in a WHITE rounded box with BLACK text. The others are white text on a dark translucent rounded box, and the next word is greyed out. Synced word by word to the voice.
- **Object tags:** small white-outline pills with white UPPERCASE text on black ("PSYCHOLOGY", "CASINO") pinned to objects in the scene. They name what you are looking at.
- **Numbered steps:** white circles with a black number (1, 2, 3, 4) placed in the scene when the voice says "step 1, step 2..."; the active one glows.
- **Chapter bar (bottom, above the caption zone):** a thin progress line plus a small label on the left ("PROOF") and the chapter name on the right ("THE DOPAMINE LOOP"), in small white caps.
- **Rules:**
  - White text on black: always high contrast, never colour on colour.
  - At most one headline, one caption line and 1-2 tags on screen at a time.
  - Everything the voice names is labelled on screen.
  - Keep everything inside the safe zone. The right 230 px stay clear (action rail).
