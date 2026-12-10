// uso: node render.js <id> [--novoice] [--fps 30] [--from ms --to ms]
const { chromium } = require("playwright");
const { spawn, execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const id = process.argv[2];
const args = process.argv.slice(3);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const FPS = Number(opt("--fps", 30));
const ROOT = __dirname;
const WORK = path.join(ROOT, "work", id);
fs.mkdirSync(WORK, { recursive: true });
const URL = `http://127.0.0.1:5173/fx?v=${id}`;

async function open(b) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on("pageerror", (e) => console.log("PAGEERR", e.message.slice(0, 300)));
  await p.goto(URL, { waitUntil: "networkidle", timeout: 180000 });
  await p.waitForFunction(() => window.__fx && window.__fx.ready, null, { timeout: 60000 });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  return p;
}

(async () => {
  const b = await chromium.launch();
  let p = await open(b);
  if (!args.includes("--novoice")) {
    const script = await p.evaluate(() => window.__fx.script);
    fs.writeFileSync(path.join(WORK, "script.json"), JSON.stringify(script, null, 1));
    console.log(execFileSync("python3", [path.join(ROOT, "voice.py"), id, path.join(WORK, "script.json")]).toString());
    await p.close();
    p = await open(b);
  }
  const total = await p.evaluate(() => window.__fx.total);
  const from = Number(opt("--from", 0));
  const to = Math.min(total, Number(opt("--to", total)));
  const n = Math.floor(((to - from) / 1000) * FPS);
  const out = path.join(WORK, `${id}.mp4`);
  const audio = path.join(WORK, "audio.wav");
  const ff = spawn("ffmpeg", [
    "-y", "-loglevel", "error",
    "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-",
    ...(fs.existsSync(audio) ? ["-ss", String(from / 1000), "-i", audio] : []),
    "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-tune", "animation",
    "-profile:v", "high", "-level", "4.2", "-pix_fmt", "yuv420p",
    "-maxrate", "14M", "-bufsize", "28M", "-g", String(FPS * 2),
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
    "-shortest", "-movflags", "+faststart", out,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const stage = p.locator("#stage");
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    const ms = from + (f * 1000) / FPS;
    await p.evaluate((m) => window.__fx.seek(m), ms);
    const buf = await stage.screenshot({ type: "png" });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (f % 150 === 0) console.log(`quadro ${f}/${n} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  await b.close();
  console.log("OK", out);
})();
