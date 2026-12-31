/**
 * QA harness for the founder's profile page (/doctors/dr-siraj-ur-rahman).
 * Adapted from scripts/doctor-page-qa.mjs (the Dr. Miftah harness) with
 * the checks that only apply to his page removed, and the founder page's
 * own checks added.
 *
 *   node scripts/siraj-page-qa.mjs
 *       spawns `next start -p 3311` (run `npm run build` first).
 *   DOCTOR_QA_NO_SERVER=1 node scripts/siraj-page-qa.mjs
 *       reuse a server already running on port 3311.
 *   DOCTOR_QA_SHOTS=0  skip the per-section screenshots.
 *
 * Per viewport (1440, 1280, 1024, 768, 430, 390, 375):
 *   - no horizontal overflow, no content escaping the viewport
 *   - phones: no image taller than 65% of the viewport
 *   - every image in <main> has alt text; nothing left hidden after scroll
 *   - section headings clear the fixed header; CLS < 0.1
 *   - the header portrait is never drawn wider than its 714 px file
 *   - no YouTube player or iframe is requested before a click
 * Once (1440): one h1 with the exact name; visible breadcrumb = JSON-LD
 * BreadcrumbList; JSON-LD Person/Physician; content rules (no "Smile
 * Designer", no case-split wording, no banned claim words, no numbered
 * labels); every in-page /treatments and /clinic link returns 200;
 * opening hours match lib/site-data.ts; navbar lists both doctors.
 * Interaction (1440 + 390): public talks consent gate and iframe, talk
 * switching by keyboard; press archive and photograph lightboxes (Esc,
 * arrows, focus return); rail buttons disable at the ends.
 * Reduced motion (390): no running animations, nothing hidden.
 * Section screenshots -> qa-shots/siraj/<viewport>/<nn>-<section>.jpg
 */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = 3311;
const ROUTE = "/doctors/dr-siraj-ur-rahman";
const ORIGIN = `http://localhost:${PORT}`;
const URL = ORIGIN + ROUTE;
const SHOTS = process.env.DOCTOR_QA_SHOTS !== "0";
const SHOT_DIR = path.join(root, "qa-shots", "siraj");
const NAME = "Dr. Mohd. Siraj Ur Rahman";

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1280", width: 1280, height: 800 },
  { name: "1024", width: 1024, height: 768 },
  { name: "768", width: 768, height: 1024 },
  { name: "430", width: 430, height: 932 },
  { name: "390", width: 390, height: 844 },
  { name: "375", width: 375, height: 812 },
];
const INTERACTION_VPS = new Set(["1440", "390"]);

/* Hours from lib/site-data.ts, read from the source so the check never
   drifts from the constants. */
const siteData = await readFile(path.join(root, "lib", "site-data.ts"), "utf8");
const HOURS = {
  mehdipatnam: siteData.match(/export const mehdipatnamHours = "([^"]+)"/)?.[1],
  nampally: siteData.match(/export const nampallyHours = "([^"]+)"/)?.[1],
};

/* ---- server ------------------------------------------------------- */
let server;
if (!process.env.DOCTOR_QA_NO_SERVER) {
  server = spawn("npx", ["next", "start", "-p", String(PORT)], { cwd: root, stdio: "pipe", shell: true });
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

const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);
};

const INIT = () => {
  // Pre-accept necessary cookies only (embedded media NOT allowed).
  localStorage.setItem(
    "neodent-cookie-consent-v1",
    JSON.stringify({ necessary: true, media: false, timestamp: new Date().toISOString(), version: "1" }),
  );
  window.__cls = 0;
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
  }).observe({ type: "layout-shift", buffered: true });
};

async function scrollThrough(p) {
  await p.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await p.waitForTimeout(1400);
}

async function openPage(browser, vp, opts = {}) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: opts.reducedMotion ?? "no-preference",
    hasTouch: vp.width < 768,
  });
  await ctx.addInitScript(INIT);
  const p = await ctx.newPage();
  const requests = [];
  p.on("request", (r) => requests.push(r.url()));
  await p.goto(URL, { waitUntil: "networkidle" });
  return { ctx, p, requests };
}

const HIDDEN_PROBE = () => {
  const out = [];
  const sel = "main h1, main h2, main h3, main p, main img, main a, main button, main li, main figcaption";
  for (const el of document.querySelectorAll(sel)) {
    if (el.closest("[aria-hidden='true'], [hidden], [role='dialog'], dialog, details:not([open])")) continue;
    // Disabled rail arrows are dimmed on purpose.
    if (el.matches(":disabled")) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    let o = 1;
    for (let n = el; n && n !== document.body; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity);
    if (o < 0.5) out.push(`${el.tagName.toLowerCase()}:${(el.textContent || el.getAttribute("alt") || "").trim().slice(0, 40)}`);
  }
  return out;
};

const isPlayerRequest = (u) => /youtube(-nocookie)?\.com\/(embed|iframe_api|s\/player)/i.test(u);

async function viewportChecks(browser, vp) {
  const { ctx, p, requests } = await openPage(browser, vp);
  const tag = `[${vp.name}]`;
  const mobile = vp.width <= 430;
  await scrollThrough(p);

  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(`${tag} no horizontal page overflow`, overflow <= 0, `delta ${overflow}px`);

  const escaping = await p.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    for (const el of document.querySelectorAll(
      "main img, main h1, main h2, main h3, main p, main a, main button, main dd, main dt, main address, main figcaption",
    )) {
      if (el.closest("[aria-hidden='true'], [hidden], [role='dialog'], dialog, [data-swipe]")) continue;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (r.left < -1 || r.right > vw + 1) out.push(`${el.tagName.toLowerCase()}(${Math.round(r.left)}→${Math.round(r.right)}):${(el.textContent || el.getAttribute("alt") || "").trim().slice(0, 30)}`);
    }
    return out;
  });
  check(`${tag} no content escapes the viewport`, escaping.length === 0, escaping.slice(0, 6).join(" | "));

  if (mobile) {
    const tall = await p.evaluate(() => {
      const vh = window.innerHeight;
      return [...document.querySelectorAll("main img")]
        .filter((i) => !i.closest("[aria-hidden='true'], [hidden], dialog"))
        .map((i) => ({ h: Math.round(i.getBoundingClientRect().height), alt: i.alt.slice(0, 50) }))
        .filter((x) => x.h > vh * 0.65)
        .map((x) => `${x.h}px ${x.alt}`);
    });
    check(`${tag} no image taller than 65% of viewport`, tall.length === 0, tall.join(" | "));
  }

  const noAlt = await p.evaluate(() =>
    [...document.querySelectorAll("main img")]
      .filter((i) => !i.alt.trim() && !i.closest("[data-talk-facade]"))
      .map((i) => i.src.split("/").pop()),
  );
  check(`${tag} every content image has alt text`, noAlt.length === 0, noAlt.join(", "));

  const hidden = await p.evaluate(HIDDEN_PROBE);
  check(`${tag} no content left hidden after scroll`, hidden.length === 0, hidden.slice(0, 6).join(" | "));

  /* A heading must be readable where a visitor lands on it: scrolled to
     just below the fixed bar (not to y=0, which the bar always covers;
     the Dr. Miftah harness does that and fails on both pages). */
  const covered = await p.evaluate(async () => {
    const out = [];
    const navH = document.querySelector(".nav")?.getBoundingClientRect().height ?? 0;
    for (const h of document.querySelectorAll("main section h2")) {
      const y = window.scrollY + h.getBoundingClientRect().top - navH - 12;
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 60));
      const r = h.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + Math.min(20, r.width / 2), r.top + Math.min(8, r.height / 2));
      if (!hit || !h.contains(hit)) out.push(h.textContent.trim().slice(0, 30));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return out;
  });
  check(`${tag} section headings readable below the fixed bar`, covered.length === 0, covered.join(" | "));

  /* The two in-page header links land with their heading clear of the bar. */
  for (const anchor of ["#clinical-focus", "#public-talks"]) {
    const landed = await p.evaluate(async (a) => {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.querySelector(`a[href='${a}']`)?.click();
      await new Promise((r) => setTimeout(r, 1600));
      const h = document.querySelector(`${a} h2`);
      const navB = document.querySelector(".nav")?.getBoundingClientRect().bottom ?? 0;
      const r = h.getBoundingClientRect();
      return { ok: r.top >= navB - 1 && r.bottom <= window.innerHeight, top: Math.round(r.top), nav: Math.round(navB) };
    }, anchor);
    check(`${tag} header link ${anchor} lands with its heading clear`, landed.ok, JSON.stringify(landed));
  }
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));

  const cls = await p.evaluate(() => window.__cls);
  check(`${tag} cumulative layout shift < 0.1`, cls < 0.1, cls.toFixed(4));

  const portrait = await p.evaluate(() => {
    const img = document.querySelector("section[aria-labelledby='siraj-hero-title'] img");
    if (!img) return null;
    const r = img.getBoundingClientRect();
    // object-fit: contain -> the drawn width is the box width scaled to the file ratio.
    const drawn = Math.min(r.width, r.height * (714 / 623));
    return { drawn: Math.round(drawn), loaded: img.complete && img.naturalWidth > 0 };
  });
  check(
    `${tag} header portrait loaded, drawn ≤ 714px wide`,
    !!portrait && portrait.loaded && portrait.drawn <= 714,
    portrait ? `${portrait.drawn}px` : "missing",
  );

  const players = requests.filter(isPlayerRequest);
  const iframes = await p.locator("main iframe").count();
  check(`${tag} no YouTube player/iframe before a click`, players.length === 0 && iframes === 0, `${players.length} requests, ${iframes} iframes`);

  if (INTERACTION_VPS.has(vp.name)) {
    try {
      await interactionChecks(p, tag, requests);
    } catch (err) {
      check(`${tag} interaction checks completed`, false, err.message.split("\n")[0]);
      await p.keyboard.press("Escape").catch(() => {});
    }
  }

  if (SHOTS) {
    const dir = path.join(SHOT_DIR, vp.name);
    await mkdir(dir, { recursive: true });
    await p.addStyleTag({ content: ".nav, .mobile-bar, .floating-cta, nextjs-portal { visibility: hidden !important; }" });
    const sections = p.locator("main section[aria-labelledby^='siraj-']");
    const n = await sections.count();
    for (let i = 0; i < n; i++) {
      const s = sections.nth(i);
      const id = ((await s.getAttribute("aria-labelledby")) ?? `s${i}`).replace(/^siraj-|-title$/g, "");
      await s.scrollIntoViewIfNeeded();
      await p.waitForTimeout(250);
      await s.screenshot({ path: path.join(dir, `${String(i).padStart(2, "0")}-${id}.jpg`), type: "jpeg", quality: 62 });
    }
  }
  await ctx.close();
}

async function lightboxCheck(p, tag, openerSel, label) {
  const opener = p.locator(openerSel).first();
  await opener.scrollIntoViewIfNeeded();
  await opener.click({ timeout: 5000 });
  const dialog = p.locator("dialog[open]");
  await dialog.waitFor({ timeout: 5000 });
  const first = await dialog.locator("img").first().getAttribute("src");
  await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(400);
  const second = await dialog.locator("img").first().getAttribute("src");
  check(`${tag} ${label} viewer opens and ArrowRight moves on`, !!first && first !== second);
  await p.keyboard.press("Escape");
  await dialog.waitFor({ state: "detached", timeout: 5000 }).catch(() => dialog.waitFor({ state: "hidden", timeout: 5000 }));
  const refocused = await opener.evaluate((el) => el === document.activeElement || el.contains(document.activeElement));
  check(`${tag} ${label} viewer closes on Esc, focus returns`, refocused);
}

async function interactionChecks(p, tag, requests) {
  /* Public talks: switch by keyboard, consent gate, then iframe. */
  const talk = p.locator("[data-talk='yF-UJruuj6k']");
  await talk.scrollIntoViewIfNeeded();
  await talk.focus();
  await p.keyboard.press("Enter");
  await p.waitForTimeout(500);
  check(`${tag} talk selected by keyboard`, (await talk.getAttribute("aria-pressed")) === "true");
  const facade = p.locator("[data-talk-facade]");
  await facade.scrollIntoViewIfNeeded();
  await facade.click();
  const gate = p.locator("[aria-label='Allow embedded YouTube content']");
  await gate.waitFor({ timeout: 5000 });
  check(`${tag} consent gate shown before any player loads`, (await p.locator("main iframe").count()) === 0 && requests.filter(isPlayerRequest).length === 0);
  await p.locator("[data-testid='button-allow-media-yF-UJruuj6k']").click();
  const iframe = p.locator("main iframe");
  await iframe.waitFor({ timeout: 5000 });
  const src = await iframe.getAttribute("src");
  check(`${tag} youtube-nocookie iframe after consent`, !!src && src.startsWith("https://www.youtube-nocookie.com/embed/yF-UJruuj6k"), src ?? "");
  check(`${tag} no autoplay`, !!src && !/autoplay=1/.test(src));

  /* Press archive: rail buttons disabled at the start, lightbox. */
  const prev = p.locator("button[aria-label='Previous clippings']");
  await prev.scrollIntoViewIfNeeded();
  check(`${tag} press rail "previous" disabled at the start`, await prev.isDisabled());
  await lightboxCheck(p, tag, "section[aria-labelledby='siraj-recognition-title'] button[aria-haspopup='dialog']", "press");
  await lightboxCheck(p, tag, "section[aria-labelledby='siraj-wall-title'] a[aria-haspopup='dialog']", "photograph");
}

async function onceChecks(browser) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(INIT);
  const p = await ctx.newPage();
  const res = await p.goto(URL, { waitUntil: "networkidle" });
  check("[page] HTTP 200", res?.status() === 200, String(res?.status()));

  const h1 = await p.$$eval("h1", (hs) => hs.map((h) => h.textContent.replace(/\s+/g, " ").trim()));
  check("[page] exactly one h1, the exact name", h1.length === 1 && h1[0] === NAME, h1.join(" | "));

  const title = await p.title();
  check("[page] title", title === `${NAME} | Prosthodontist & Implantologist Hyderabad`, title);
  const desc = await p.getAttribute("meta[name='description']", "content");
  check("[page] meta description ≤ 155 chars", !!desc && desc.length <= 155, `${desc?.length}`);
  const canonical = await p.getAttribute("link[rel='canonical']", "href");
  check("[page] self canonical", !!canonical && canonical.endsWith(ROUTE), canonical ?? "");
  const ogImage = await p.getAttribute("meta[property='og:image']", "content");
  check("[page] og:image is the founder image", !!ogImage && ogImage.includes("og-dr-siraj-ur-rahman-1200x630.jpg"), ogImage ?? "");

  const ld = await p.$$eval("script[type='application/ld+json']", (ss) => ss.map((s) => JSON.parse(s.textContent)));
  const flat = ld.flat();
  const profile = flat.find((e) => e["@type"] === "ProfilePage");
  const crumbs = flat.find((e) => e["@type"] === "BreadcrumbList" && String(e["@id"]).includes("dr-siraj"));
  check(
    "[schema] ProfilePage -> Person/Physician, Dentistry, worksFor organization",
    !!profile &&
      [].concat(profile.mainEntity["@type"]).includes("Physician") &&
      profile.mainEntity.name === NAME &&
      profile.mainEntity.medicalSpecialty === "Dentistry" &&
      String(profile.mainEntity.worksFor?.["@id"]).endsWith("/#organization"),
  );
  const visibleCrumbs = await p.$$eval("nav[aria-label='Breadcrumb'] li", (ls) => ls.map((l) => l.textContent.replace("/", "").trim()));
  check(
    "[schema] visible breadcrumb = BreadcrumbList",
    !!crumbs && JSON.stringify(crumbs.itemListElement.map((i) => i.name)) === JSON.stringify(visibleCrumbs),
    visibleCrumbs.join(" > "),
  );
  const org = flat.find((e) => e["@type"] === "MedicalOrganization");
  check(
    "[schema] Organization names the founder by @id",
    !org || String(org.founder?.["@id"]).endsWith(`${ROUTE}/#person`),
    org ? JSON.stringify(org.founder) : "organization not on this page",
  );

  const text = await p.evaluate(() => document.querySelector("main").innerText);
  check("[content] no \"Smile Designer\"", !/smile designer/i.test(text));
  check("[content] no case-split wording", !/\bonly (sees|treats|handles)\b|\brefer(red)? to dr\b/i.test(text));
  const banned = text.match(/\b(best|leading|top|number one|painless|affordable|cheap|guarantee[ds]?)\b/gi) ?? [];
  check("[content] no banned claim words", banned.length === 0, [...new Set(banned)].join(", "));
  check("[content] name spelled only the approved way", !/Sirajur|Mohammad Siraj|Md\. Siraj/i.test(text));
  check("[content] Mehdipatnam hours match site-data", !!HOURS.mehdipatnam && text.includes(HOURS.mehdipatnam), HOURS.mehdipatnam);
  check("[content] Nampally hours match site-data", !!HOURS.nampally && text.includes(HOURS.nampally), HOURS.nampally);

  const hrefs = await p.$$eval("main a[href^='/treatments'], main a[href^='/clinic'], main a[href='/about'], main a[href='/contact'], main a[href='/doctors']", (as) => [...new Set(as.map((a) => a.getAttribute("href")))]);
  const bad = [];
  for (const h of hrefs) {
    const r = await p.request.get(ORIGIN + h);
    if (r.status() !== 200) bad.push(`${h} ${r.status()}`);
  }
  check(`[links] all ${hrefs.length} internal links return 200`, bad.length === 0, bad.join(", "));
  const scope = await p.$$eval("section[aria-labelledby='siraj-scope-title'] a", (as) => as.map((a) => a.getAttribute("href")));
  check("[links] seven treatment cards", scope.length === 7 && scope.every((h) => h.startsWith("/treatments/")));

  // Navbar: the Doctors dropdown renders its links only when opened.
  await p.locator("[data-testid='button-nav-doctors']").click();
  await p.locator("#desktop-doctors-panel").waitFor({ timeout: 5000 });
  const navLinks = await p.$$eval("#desktop-doctors-panel a[href^='/doctors/']", (as) =>
    as.map((a) => ({ href: a.getAttribute("href"), text: a.textContent.trim(), current: a.getAttribute("aria-current") })),
  );
  check(
    "[nav] Doctors menu lists both profiles, founder first",
    navLinks.length === 2 && navLinks[0].href === ROUTE && navLinks[0].text === NAME && navLinks[1].href === "/doctors/dr-miftah-ur-rahman",
    navLinks.map((l) => l.text).join(" | "),
  );
  check("[nav] this page is marked current", navLinks.some((l) => l.href === ROUTE && l.current === "page"));
  await p.keyboard.press("Escape");
  await ctx.close();
}

async function reducedMotionCheck(browser) {
  const vp = VIEWPORTS.find((v) => v.name === "390");
  const { ctx, p } = await openPage(browser, vp, { reducedMotion: "reduce" });
  await scrollThrough(p);
  const running = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
  check("[reduced-motion] no running animations", running === 0, `${running} running`);
  const hidden = await p.evaluate(HIDDEN_PROBE);
  check("[reduced-motion] all content visible", hidden.length === 0, hidden.slice(0, 6).join(" | "));
  await ctx.close();
}

const browser = await chromium.launch();
try {
  await onceChecks(browser);
  for (const vp of VIEWPORTS) {
    try {
      await viewportChecks(browser, vp);
    } catch (err) {
      check(`[${vp.name}] run completed`, false, err.message.split("\n")[0]);
    }
  }
  await reducedMotionCheck(browser);
} finally {
  await browser.close();
  if (server) {
    if (process.platform === "win32") spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"]);
    else server.kill();
  }
}

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) {
  console.log("Failed:\n  " + failed.map((f) => f.name).join("\n  "));
  process.exitCode = 1;
}
