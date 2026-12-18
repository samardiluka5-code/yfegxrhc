import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const frames = process.argv[2].split(",").map(Number);
const scale = Number(process.argv[3] ?? 0.5);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const opts = { serveUrl, id: "PisaShort", inputProps: { audio: false },
  browserExecutable: "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell",
  chromiumOptions: { gl: "swangle" } };
const composition = await selectComposition(opts);
fs.mkdirSync("out/stills", { recursive: true });
for (const frame of frames) {
  const t = Date.now();
  await renderStill({ ...opts, composition, frame, scale, output: `out/stills/f${String(frame).padStart(4, "0")}.png` });
  console.log(frame, Date.now() - t, "ms");
}
