// node scripts/render.mjs stills out/x_ 60,230 [scale]     jpg per frame
// node scripts/render.mjs video out/clip.mp4 0-129 [scale]  silent mp4 (omit the range with "all")
// LOOK=cartoon for the flat style. GL=angle to use a real GPU (default swangle = CPU, works anywhere).
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";

const [mode, out, frames, scale = "0.5"] = process.argv.slice(2);
if (!["stills", "video"].includes(mode) || !out || !frames) { console.error("usage: render.mjs stills|video <out> <frames> [scale]"); process.exit(1); }
const sandbox = "/opt/pw-browsers/chromium_headless_shell"; // Claude cloud sessions; elsewhere Remotion downloads its own
const common = {
  browserExecutable: process.env.CHROME || (fs.existsSync(sandbox) ? sandbox : undefined),
  chromiumOptions: { gl: process.env.GL || "swangle" }, timeoutInMilliseconds: 180000,
  inputProps: { look: process.env.LOOK || "real", ...(+scale < 1 ? { post: { dpr: +scale } } : {}) }, // drafts draw fewer pixels
};
fs.mkdirSync("public", { recursive: true });
fs.mkdirSync(path.dirname(out), { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx"), publicDir: path.resolve("public") });
const onBrowserLog = (l) => { if (l.type === "error" && !/404/.test(l.text)) console.log("[error]", l.text.slice(0, 1500)); };
try {
  const composition = await selectComposition({ serveUrl, id: "Short", ...common });
  if (mode === "stills") for (const frame of frames.split(",").map(Number)) {
    await renderStill({ composition, serveUrl, frame, output: `${out}${frame}.jpg`, imageFormat: "jpeg", jpegQuality: 90, scale: +scale, onBrowserLog, ...common });
    console.log("still", frame);
  } else {
    await renderMedia({ composition, serveUrl, codec: "h264", crf: 17, muted: true, outputLocation: out, scale: +scale, onBrowserLog,
      frameRange: frames === "all" ? null : frames.split("-").map(Number), ...common });
    console.log("video", out);
  }
} finally { fs.rmSync(serveUrl, { recursive: true, force: true }); } // bundles otherwise pile up in the temp folder
