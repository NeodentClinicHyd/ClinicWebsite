/**
 * Guard: no decorative numbering on the doctor profile pages.
 *
 *   node scripts/doctor-labels-qa.mjs [route ...]
 *       spawns `next start -p 3311` (run `npm run build` first) and checks
 *       each route. Default routes: both doctor profiles.
 *   DOCTOR_QA_NO_SERVER=1 node scripts/doctor-labels-qa.mjs
 *       reuse a server already running on port 3311.
 *
 * Fails when any visible element in <main> has its own text matching
 *   - a numbered label: "01 / PROFILE INDEX", "02 / In the operatory",
 *     "01 / MEHDIPATNAM — HYDERABAD"
 *   - a bare decorative index: "01" ... "09" (two digits, nothing else)
 *   - a zero-padded count: "05 Stages", "02 films", "03 publications"
 *   - a lone roman numeral marker: "i", "ii", "iii", "iv"
 * Meaningful counters ("3 of 6", "Step 2") are allowed.
 */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = 3311;
const ORIGIN = `http://localhost:${PORT}`;
const args = process.argv.slice(2).filter((a) => a.startsWith("/"));
const ROUTES = args.length
  ? args
  : ["/doctors/dr-miftah-ur-rahman", "/doctors/dr-siraj-ur-rahman"];

let server;
if (!process.env.DOCTOR_QA_NO_SERVER) {
  server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    cwd: root,
    stdio: "pipe",
    shell: true,
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("server start timeout")), 60000);
    const onData = (d) => {
      if (/Ready|started|Local/i.test(String(d))) {
        clearTimeout(timer);
        resolve();
      }
    };
    server.stdout?.on("data", onData);
    server.stderr?.on("data", onData);
  });
}

let failed = 0;
const browser = await chromium.launch();
try {
  for (const route of ROUTES) {
    for (const vp of [
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
    ]) {
      const ctx = await browser.newContext({ viewport: vp, reducedMotion: "reduce" });
      const p = await ctx.newPage();
      const res = await p.goto(ORIGIN + route, { waitUntil: "networkidle" });
      if (!res || res.status() !== 200) {
        console.log(`FAIL  ${route} @${vp.width}  — HTTP ${res?.status()}`);
        failed++;
        await ctx.close();
        continue;
      }
      const hits = await p.evaluate(() => {
        const PATTERNS = [
          /^\s*\d{2}\s*\/\s*\S/, // "01 / LABEL"
          /^\s*0\d\s*$/, // bare "01"
          /^\s*0\d\s+[A-Za-z]/, // "05 Stages", "02 films"
          /\b0\d\s+(publications|films|stages|institutions|clippings|photographs)\b/i,
          /^\s*(i|ii|iii|iv|v)\s*$/, // roman markers
        ];
        const out = [];
        const main = document.querySelector("main");
        if (!main) return ["<main> missing"];
        for (const el of main.querySelectorAll("*")) {
          if (el.closest("dialog, [hidden], script, style, svg")) continue;
          // Meaningful step counters (the smile design case: "Step 3 of 6").
          if (el.closest('[class*="SmileDesignStory"]')) continue;
          // The element's own text (direct text nodes only).
          let own = "";
          for (const n of el.childNodes) if (n.nodeType === 3) own += n.textContent;
          own = own.replace(/\s+/g, " ").trim();
          if (!own) continue;
          const cs = getComputedStyle(el);
          if (cs.display === "none" || cs.visibility === "hidden") continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue;
          // Whole visible text of a small label element, to catch "01 / " + text split over nodes.
          const full = (el.textContent || "").replace(/\s+/g, " ").trim();
          const candidates = full.length <= 60 ? [own, full] : [own];
          if (candidates.some((t) => PATTERNS.some((re) => re.test(t)))) {
            out.push(`<${el.tagName.toLowerCase()} class="${el.className}"> "${full.slice(0, 60)}"`);
          }
        }
        return [...new Set(out)];
      });
      if (hits.length) {
        failed++;
        console.log(`FAIL  ${route} @${vp.width}  — ${hits.length} numbered label(s)`);
        for (const h of hits) console.log(`        ${h}`);
      } else {
        console.log(`PASS  ${route} @${vp.width}  — no decorative numbering`);
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  if (server) {
    if (process.platform === "win32") spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"]);
    else server.kill();
  }
}
console.log(failed ? `\n${failed} check(s) failed` : "\nAll label checks passed");
process.exit(failed ? 1 : 0);
