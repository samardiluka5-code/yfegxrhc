---
name: animation-skills
description: Makes vertical 9:16 animated reels in code, no footage needed, in 16 styles (kurzgesagt, vox, ps2, sims, roblox, minecraft, stick-figure, map-route, graph and more). Use when the user asks for an animated reel, short or explainer, or names one of these styles.
---

# Animation skills (16 styles)

Makes a finished vertical animation (mp4, 1080x1920, 30 fps) for Instagram Reels, TikTok or Shorts, rendered in code with GSAP, three.js, HyperFrames and Playwright. Based on github.com/artemnovitckii/claude-animation-skills (MIT).

## How to use
1. Pick the style from the list below that best fits the request. If the user named one (for example "/vox" or "Kurzgesagt style"), use that one. If nothing fits clearly, suggest two or three styles.
2. Read `styles/<style>/STYLE.md` in this skill's folder and follow it exactly. Wherever it says "base directory of this skill", use `<this skill's folder>/styles/<style>`. Its paths to the shared kit (`../../kit`) then resolve to `kit/` in this skill's folder.
3. First use: the style's steps run `kit/setup.sh` once (it needs ffmpeg, Node 18+ and Python 3.9+, and installs three.js, Playwright, GSAP and HyperFrames). `stick-figure` and `zach-d-films` also need `bash kit/setup.sh --voice` for the free local voice and word timings (about 1 GB).
4. Send the finished mp4 and the contact sheet to the user.

Captions and voiceover can be in Croatian or English; keep the style's taste rules for caption length.

## Styles
- **anthropic** — Makes a quiet, film-like "locked horizon" animation for a reel, in the style of Anthropic's launch films. One curved horizon stays on exactly the same pixels while whole worlds hard-cut around it and 
- **breakdown** — Makes a 3D exploded-view animation for a reel. A phone floats on a dark studio backdrop, comes apart layer by layer (glass, screen, frame, board and battery, back), and each part gets a thin leader li
- **dan-koe** — Makes Dan Koe style minimal black-and-white line art for a reel. One white dot on pure black grows into a hairline tree that splits in two at every step, the tips light up, a pulse ring and sparks go 
- **graph** — Makes a minimal line-graph animation for a reel. A smooth black line draws itself on white (or white on black) while one big number counts up with the tip, then lands on the final value. Use when the 
- **kurzgesagt** — Makes a Kurzgesagt style flat-vector space explainer shot for a reel. Deep navy-purple space with twinkling stars, flat planets lit from one side with a dark crescent and a soft glow, bright rounded l
- **low-poly** — Makes a PS1/N64-era low-poly 3D animation for a reel, in the style of "low poly shorts". Chunky low-resolution pixels, wobbly vertices, dithering, flat warm lighting and small yellow captions with a t
- **map-route** — Makes a 3D map animation for a reel. A clean white city with parks and a river, a coloured route that draws itself from start to destination while the camera follows, a red pin that drops with a bounc
- **minecraft** — Makes a Minecraft-style blocky voxel animation for a reel. A cottage builds itself block by block on a grassy hill, about 165 blocks dropping in with a bounce, then the chimney slams in with a puff of
- **minimalistic-graphics** — Makes a minimal black-and-white line-art animation for a reel. Thin outlined steps rise one by one, a white dot hops up them, and at the top an orbit draws around it and a short second line swaps in. 
- **ps2** — Makes a PlayStation-2-era game scene for a reel, like an open-world game from 2001 to 2005 on an old TV. Soft low-resolution 3D, low-poly people and cars with painted textures, neon on wet streets, th
- **roblox** — Makes a Roblox-style 3D animation for a reel, with blocky game people. Soft rounded plastic, simple drawn faces, bright clean rooms and one-word white captions. The built-in scene is "The floor is lav
- **sims** — Makes a 2004 life-sim game scene for a reel, in the style of The Sims. A house with the walls cut away seen from above, striped wallpaper, a slightly stiff game person with painted clothes and a float
- **stick-figure** — Makes a code-animated stick-figure explainer reel (9:16, 30 to 45 s) from a question or topic. A bright cartoon world with thick outlines, stick people with big white heads and faces, constant camera 
- **vox** — Makes a Vox style paper-collage explainer shot for a reel. A real desk with a folded paper map, halftone black-and-white cut-outs with white scissor edges and soft shadows, flat yellow, red yarn, bold
- **zach-3d-films** — Makes a 3D cartoon "what if" explainer short (9:16) entirely in code with three.js, in the style of Zack D. Films-type videos. The same skill as /zach-d-films under the name used in the reel. Procedur
- **zach-d-films** — Makes a 3D cartoon "what if" explainer short (9:16) in the style of Zack D. Films-type videos, entirely in code with three.js. Procedural cartoon people, props and effects, a blue studio sky, slow-mot

## Notes
- The quick 2D styles render in about 10 s, the 3D ones in 1.5 to 2.5 min. `stick-figure` and `zach-d-films` are full explainer reels with script, voice and timed captions: a working session, not one command.
- The styles are named after the looks they make and are not affiliated with any of those brands. Don't copy their characters, logos or artwork.
