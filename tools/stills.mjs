// Usage: [COMP=<id>] node tools/stills.mjs <outDir> <sec> [sec...]  -> renders stills (default composition: Switzerland) at 1/3 scale
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [outDir, ...secs] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: process.env.COMP ?? "Switzerland" });
for (const s of secs) {
  const frame = Math.round(Number(s) * 30);
  await renderStill({ composition, serveUrl, frame, output: path.join(outDir, `f_${String(frame).padStart(6, "0")}.jpg`), imageFormat: "jpeg", scale: 1 / 3 });
  process.stdout.write(`${s} `);
}
console.log("done");
