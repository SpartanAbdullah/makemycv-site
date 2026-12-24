/**
 * Generates public/og/pro.png, the 1200x630 picture of /pro when it is shared
 * (24 Dec 2026): the headline, and one CV line before and after.
 *
 *   node scripts/generate-pro-og.mjs
 *
 * The words come from lib/pro/content.ts, read as text, so the picture cannot
 * say something the page does not. No price: a picture stays in a chat long
 * after a price has moved. Re-run after changing the headline or the example;
 * never hand-edit the PNG. Drawn in Chrome with the site's own font.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const req = createRequire(import.meta.url);
const load = () => {
  // The app repo carries Playwright; this one does not.
  for (const c of ["playwright", ...["makemycv-app", "makemycv-app-wt-polish"].map((d) => path.resolve(root, "..", d, "node_modules/playwright"))]) {
    try {
      return req(c).chromium;
    } catch {
      /* the next one */
    }
  }
  throw new Error("Playwright not found: look in ../makemycv-app/node_modules");
};

const src = fs.readFileSync(path.join(root, "lib/pro/content.ts"), "utf8").replace(/\r\n/g, "\n");
const pick = (re) => {
  const m = src.match(re);
  if (!m) throw new Error(`not in lib/pro/content.ts: ${re}`);
  return m.slice(1);
};
const [first, second] = pick(/PRO_HEADLINE = \{ first: "([^"]+)", second: "([^"]+)" \}/);
const [before] = pick(/before: \{[\s\S]*?bullets: \["[^"]+", "([^"]+)"\]/);
const [after] = pick(/after: \{[\s\S]*?bullets: \["[^"]+", "([^"]+)"\]/);
const [made] = pick(/label: "(Made-up example)\./);
const ask = "VAT returns";
if (!after.includes(ask)) throw new Error(`the line after does not hold "${ask}"`);

const data = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString("base64")}`;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Outfit; src: url(${data("app/fonts/outfit-variable.woff2", "font/woff2")}); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #1b2a4a; color: #fff; font-family: Outfit; padding: 48px 64px 72px; display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 18px; }
.brand img { height: 60px; margin-left: -9px; }
.pro { font-size: 27px; font-weight: 800; letter-spacing: .14em; line-height: 1; padding: 9px 11px 9px 15px; border-radius: 10px; background: #e2bd74; color: #131f38; }
h1 { margin-top: 44px; font-size: 86px; line-height: 1.04; letter-spacing: -.028em; font-weight: 700; }
h1 span { display: block; color: #e2bd74; }
.proof { margin-top: auto; display: grid; grid-template-columns: max-content 76px 1fr; align-items: center; }
.ask { text-align: left; }
.ask p { font-size: 21px; color: #c3cad9; margin-bottom: 10px; }
.ask b { display: inline-block; border: 2px solid #c49a48; border-radius: 999px; background: #131f38; color: #e2bd74; font-size: 26px; font-weight: 600; padding: 8px 20px; }
svg { position: relative; z-index: 1; width: 76px; height: 170px; overflow: visible; }
.sheet { background: #fff; color: #0b0f0c; border-radius: 14px; padding: 22px 30px 24px; }
.made { position: absolute; right: 64px; bottom: 34px; font-size: 21px; color: #c3cad9; }
.sheet p { font-size: 23px; color: #5b625a; }
.sheet .after { margin-top: 10px; font-size: 33px; line-height: 1.25; font-weight: 600; color: #0b0f0c; letter-spacing: -.01em; }
mark { background: #f6efe0; color: inherit; box-shadow: inset 0 -4px 0 #c49a48; padding: 0 2px; }
</style><div class="brand"><img src="${data("public/logos/logo-white.svg", "image/svg+xml")}"><span class="pro">PRO</span></div>
<h1>${first}<span>${second}</span></h1>
<div class="proof"><div class="ask"><p>The ad asks for</p><b>${ask}</b></div>
<svg viewBox="0 0 76 170" fill="none"><path d="M0 104 C46 104 30 116 76 116" stroke="#e2bd74" stroke-width="4" stroke-linecap="round"/><circle cx="76" cy="116" r="8" fill="#c49a48" stroke="#fff" stroke-width="4"/></svg>
<div class="sheet"><p>Before: ${before}</p><p class="after">${after.replace(ask, `<mark>${ask}</mark>`)}</p></div></div><p class="made">${made}</p>`;

const browser = await load().launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "public/og/pro.png") });
await browser.close();
console.log("wrote public/og/pro.png");
