/**
 * MakeMyCV Pro on the site (22 Dec 2026): `npm run test:pro`.
 *
 * lib/pro/* and components/pro/* are copies of the app's files, where the
 * full test (prices against the shop's own list) lives. This one holds what
 * can go wrong on this side: a price typed in a page, a page that looks open
 * while packs are not on sale, a home page title that moved.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { launchOffer, PRO_OFFER_COMING, PRO_PACKS, PRO_SPENDS, proFaqs } from "../lib/pro/content";
import { PRO_MOMENTS } from "../lib/pro/moments";
import { PRO_SURFACES } from "../lib/pro/track";
import { PRO_OPEN } from "../lib/config/proState";
import { homepageFaqs } from "../components/home/FAQ";

const root = path.join(__dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8").replace(/\r\n/g, "\n");
const noComments = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
let done = 0;
const check = (name: string, fn: () => void) => {
  fn();
  done += 1;
  console.log(`  ok  ${name}`);
};

check("the prices are the ones agreed on 21 Dec 2026 (the app's lib/credits/pricing.ts)", () => {
  assert.deepEqual(PRO_PACKS.map((p) => [p.id, p.credits, p.aed]), [["starter", 3000, 29], ["job_hunter", 12000, 59], ["pro", 30000, 99]]);
  assert.deepEqual(PRO_SPENDS.map((s) => [s.id, s.credits]), [["tailor", 1000], ["job_pack", 1200], ["cover_letter", 300], ["linkedin_message", 200], ["bullet_fix_session", 100]]);
});

const drawn = ["components/home/ProHome.tsx", "app/pro/page.tsx", ...fs.readdirSync(path.join(root, "components/pro")).filter((f) => f.endsWith(".tsx")).map((f) => `components/pro/${f}`)];
check("no page or component types a price or a credit amount", () => {
  for (const f of drawn) assert.doesNotMatch(noComments(read(f)), /AED \d|\b\d{1,3},\d{3}\b|\b(29|59|99)\b/, f);
});

check("closed unless NEXT_PUBLIC_PRO_OPEN is exactly 1, and a closed page sells nothing", () => {
  assert.match(read("lib/config/proState.ts"), /export const PRO_OPEN = process\.env\.NEXT_PUBLIC_PRO_OPEN === "1";/);
  assert.match(read("components/pro/ProPage.tsx"), /\{PRO_OPEN \? \(\s*<ProLink href=\{PRO_LINKS\.buy\}/);
  assert.ok(!read("components/home/ProHome.tsx").includes("PRO_LINKS.buy"));
  assert.ok(!/"@type": "(Offer|Product)"/.test(read("app/pro/page.tsx")));
  assert.equal(launchOffer(undefined, new Date()), PRO_OFFER_COMING);
});

check("the home page: title untouched, the strip under the hero, the section after the tailoring section", () => {
  const home = read("app/page.tsx");
  assert.ok(home.includes('title: "UAE CV Format 2026: Free ATS CV Builder, No Sign-Up | MakeMyCV.ae"'));
  assert.match(home, /<HeroSection \/>\s*(\{\/\*[\s\S]*?\*\/\}\s*)?<ProStrip \/>/);
  assert.match(home, /<ApplyToJob \/>\s*(\{\/\*[\s\S]*?\*\/\}\s*)?<ProSection now=/);
});

check("the home page answers 'Is there a paid plan?' with the lowest price from the list", () => {
  const item = homepageFaqs.find((f) => f.q === "Is there a paid plan?");
  assert.ok(item && item.a.includes(`AED ${PRO_PACKS[0].aed}`) && /no subscription/i.test(item.a));
  const words = item!.a.split(/\s+/).length;
  assert.ok(words >= 40 && words <= 72, `${words} words`);
});

check("linked from the menu (both sizes), the footer, the tools, the blog and the sitemap", () => {
  assert.match(read("components/Navbar.tsx"), /href: "\/pro", label: "Pro"/);
  assert.match(read("components/Footer.tsx"), /href="\/pro"|href: "\/pro"/);
  assert.match(read("components/tools/CalculatorShared.tsx"), /<ProCard id="tool_end" \/>/);
  assert.match(read("app/blog/[slug]/page.tsx"), /<ProCard id="blog" \/>/);
  assert.match(read("app/sitemap.ts"), /'\/pro'/);
});

check("the pages that speak about paying know about Pro", () => {
  for (const f of ["app/support/page.tsx", "app/about/page.tsx", "components/jd-match/JdMatchFAQ.tsx"]) assert.match(read(f), /MakeMyCV Pro/, f);
  // A static file: it says "not on sale yet" until the switch-on release edits it.
  assert.equal(/\/pro\): .*not on sale yet/.test(read("public/llms.txt")), !PRO_OPEN);
});

check("honest words, and every card's surface is on the closed list", () => {
  const all = JSON.stringify([PRO_PACKS, PRO_SPENDS, PRO_MOMENTS, proFaqs(true), proFaqs(false)]) + drawn.map((f) => noComments(read(f))).join("\n");
  assert.doesNotMatch(all, /get hired|land (the|a|your) job|guarantee|dream job|hurry|limited time|last chance|ends soon|act now|most popular|best value|trusted by|\bresumes?\b(?!-)/i);
  for (const id of Object.keys(PRO_MOMENTS)) assert.ok((PRO_SURFACES as readonly string[]).includes(id), id);
});

console.log(`\nMakeMyCV Pro: ${done} checks passed`);
