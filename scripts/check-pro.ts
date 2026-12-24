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
import { launchOffer, PRO_HEADLINE, PRO_PACKS, PRO_REFUND, PRO_RETENTION, PRO_SPENDS, PRO_VALID_MONTHS, proFaqs } from "../lib/pro/content";
import { llmsText } from "../lib/llms";
import { proTermsDate, SELLER_FACTS } from "../lib/config/seller";
import { PRO_MOMENTS } from "../lib/pro/moments";
import { PRO_SURFACES } from "../lib/pro/track";
import { PRO_OPEN } from "../lib/config/proState";
import { PRO_ARTICLES, PRO_ROLE_THREADS, PRO_TOOL_CARDS, proCardForPost } from "../lib/pro-placement";
import { PRO_THREADS } from "../lib/pro/threads";
import { ROLE_EXAMPLES } from "../lib/cv-role-examples";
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
  assert.deepEqual(PRO_PACKS.map((p) => [p.id, p.name, p.credits, p.aed]), [["starter", "Starter", 3000, 29], ["job_hunter", "Job Hunter", 12000, 59], ["pro", "Career Marathon", 30000, 99]]);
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
  assert.equal(launchOffer(undefined, new Date()), null);
  assert.doesNotMatch(noComments(read("app/refunds/page.tsx")), /offer/i, "no discount is hinted at without a date");
  assert.equal(PRO_HEADLINE.second, "Pro fits it to each job.");
  assert.equal(launchOffer(undefined, new Date(), true), null);
});

check("the home page: title untouched, the card in the hero under the free button, the section after the tailoring section", () => {
  const home = read("app/page.tsx");
  assert.ok(home.includes('title: "UAE CV Format 2026: Free ATS CV Builder, No Sign-Up | MakeMyCV.ae"'));
  const hero = read("components/home/HeroSection.tsx");
  assert.equal((hero.match(/<ProHeroCard \/>/g) ?? []).length, 1);
  assert.ok(hero.indexOf("<ProHeroCard />") > hero.lastIndexOf("<Button"), "Pro comes after the free button, never before it");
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
  assert.match(read("components/tools/CalculatorShared.tsx"), /<ProCard id=\{PRO_TOOL_CARDS\[tool\]\} \/>/);
  assert.match(read("app/blog/[slug]/page.tsx"), /<ProCard id=\{proCardForPost\(post\.slugPath\)\} \/>/);
  assert.match(read("app/sitemap.ts"), /'\/pro'/);
});

check("one card for each page, in its own words, and never two", () => {
  const places: Record<string, string> = {
    "app/templates/page.tsx": "templates",
    "app/cv-examples-uae/page.tsx": "examples",
    "app/cv-examples-uae/[role]/page.tsx": "example_role",
    "app/jd-match/page.tsx": "jd_match_page",
    "app/resume-checker/page.tsx": "checker_page",
    "app/free-cv-maker-dubai/page.tsx": "cv_maker",
    "app/uae-job-ads-study/page.tsx": "study",
    "app/blog/page.tsx": "blog_index",
  };
  for (const [f, id] of Object.entries(places)) assert.deepEqual(read(f).match(/<Pro(Band|Card) id="[a-z_]+"/g), [`<ProBand id="${id}"`], f);
  const links = Object.values(PRO_MOMENTS).map((m) => m.cta);
  const twice = links.filter((c, i) => links.indexOf(c) !== i);
  assert.ok(twice.every((c) => c === "Fit my CV to a job ad"), `the same link words in two places: ${twice.join(", ")}`);
});

check("the map from article, role and tool to a card holds only pages that exist", () => {
  const posts = fs.readdirSync(path.join(root, "content/blog")).map((f) => f.replace(/\.mdx$/, ""));
  const mapped = Object.values(PRO_ARTICLES).flatMap((s) => s ?? []);
  assert.equal(new Set(mapped).size, mapped.length, "an article is on the map twice");
  for (const slug of mapped) assert.ok(posts.includes(slug), slug);
  for (const slug of posts) assert.equal(("surface" in PRO_MOMENTS[proCardForPost(slug)] ? "blog" : proCardForPost(slug)), "blog", slug);
  assert.deepEqual(Object.keys(PRO_ROLE_THREADS).sort(), ROLE_EXAMPLES.map((r) => r.slug).sort());
  for (const t of Object.values(PRO_ROLE_THREADS)) assert.ok(t in PRO_THREADS, t);
  assert.deepEqual(Object.keys(PRO_TOOL_CARDS), ["gratuity", "notice", "leave", "resignation"]);
});

check("the button that stays in reach on a phone leaves the cookie banner its room", () => {
  assert.match(read("app/layout.tsx"), /<ConsentClearance \/>/);
  assert.match(read("components/pro/pro.module.css"), /\.sticky \{[^}]*bottom: var\(--mmcv-consent-clear, 0px\)/);
  assert.match(read("components/consent/ConsentBanner.tsx"), /aria-label="Cookie settings"/);
});

check("the pages that speak about paying know about Pro", () => {
  for (const f of ["app/support/page.tsx", "app/about/page.tsx", "components/jd-match/JdMatchFAQ.tsx"]) assert.match(read(f), /MakeMyCV Pro/, f);
});

check("llms.txt follows the switch: closed it is the file as written, open it has the prices, terms and refunds", () => {
  const file = read("content/llms.txt");
  assert.match(file, /\/pro\): .*not on sale yet/);
  assert.equal(llmsText(file, false), file);
  const open = llmsText(file, true);
  assert.doesNotMatch(open, /not on sale|launching soon/i);
  for (const p of PRO_PACKS) assert.ok(open.includes(`AED ${p.aed}`), p.id);
  assert.match(open, /\/terms\)[\s\S]*\/refunds\)/);
  assert.equal(open.split("\n").length, file.split("\n").length + 2, "nothing else moves");
  assert.throws(() => llmsText("no line", true));
});

check("closed, the free rule of today is said wherever a machine reads it", () => {
  if (PRO_OPEN) return;
  assert.match(read("content/llms.txt"), /Until packs are on sale, tailoring is free within a daily limit/);
  assert.match(homepageFaqs.find((f) => f.q === "Is there a paid plan?")!.a, /Until packs are on sale, that is free within a daily limit/);
  assert.match(proFaqs(false).map((f) => f.a).join(" "), /free within a daily limit/);
});

check("nothing says that tailoring cannot add a thing: the checks have limits", () => {
  for (const f of ["components/home/ApplyToJob.tsx", "lib/pro/content.ts", "lib/pro/moments.ts"]) assert.doesNotMatch(noComments(read(f)), /never\s+adds?|adds nothing|no added/i, f);
});

check("terms and refunds: absent while closed, no typed number, and the rules /pro states", () => {
  assert.deepEqual({ ...PRO_REFUND, ...PRO_RETENTION, months: PRO_VALID_MONTHS }, { fullDays: 30, lastDay: 60, paymentYears: 5, trialDays: 90, months: 12 });
  for (const f of ["app/terms/page.tsx", "app/refunds/page.tsx"]) {
    const src = noComments(read(f));
    assert.match(src, /if \(!PRO_OPEN\) notFound\(\);/, f);
    assert.doesNotMatch(src, /AED \d|\b(29|30|59|60|99|90)\b|\b\d{1,2} (days|months|years)\b/, `${f}: a number is typed`);
    assert.doesNotMatch(src, /including VAT|tax invoice|\bTRN\b|gift card|prepaid|wallet|non-refundable|guarantee/i, f);
  }
  // A change-of-mind rule must never read as the end of a person's legal rights.
  assert.match(read("app/refunds/page.tsx"), /do not limit the rights you have under UAE law/);
  assert.match(read("app/terms/page.tsx"), /nothing here takes away a right it gives you/);
  // What comes later is named there without a price in credits, as on /pro.
  assert.match(read("app/terms/page.tsx"), /proSpends\(PRO_FIXES_OPEN\)\.now\.map/);
  assert.doesNotMatch(read("app/terms/page.tsx"), /PRO_SPENDS\b/);
  assert.match(read("app/sitemap.ts"), /PRO_OPEN \? \['\/terms', '\/refunds'\] : \[\]/);
  assert.match(read("components/Footer.tsx"), /\{PRO_OPEN &&\s*\[\s*\["\/terms"/);
});

check("the privacy page says nothing about payments until packs are on sale", () => {
  const src = read("app/privacy/page.tsx");
  assert.match(src, /const LAST_UPDATED = PRO_OPEN \? proTermsDate\(\) : "/);
  assert.match(src, /\{PRO_OPEN && \(\s*<Section title="MakeMyCV Pro: credits and payments" id="pro">/);
  const drawn = src.slice(src.indexOf("export default"));
  assert.equal(drawn.split("Ziina").length - 1, 2, "in the section and in the provider list, both on the switch");
  assert.equal(proTermsDate(undefined), "24 December 2026");
  assert.equal(proTermsDate("2027-01-10"), "10 January 2027");
  assert.equal(proTermsDate("soon"), "24 December 2026");
});

if (PRO_OPEN) for (const f of SELLER_FACTS.filter((x) => !x.value.trim())) console.log(`  !!  ${f.variable} is empty: /terms does not print "${f.label}"`);

check("once packs are on sale no page says less is kept, or more is free, than is true", () => {
  assert.match(read("app/about/page.tsx"), /\$\{PRO_OPEN \? ", with your credits and purchases if you buy any" : ", and nothing else"\}/);
  for (const f of ["app/privacy/page.tsx", "app/terms/page.tsx"]) {
    assert.doesNotMatch(read(f), /Everyone gets one free|without an account that is one/, f);
    assert.match(read(f).replace(/\s+/g, " "), /one for each internet connection, with or without an account|one free tailored CV for each internet connection, with or without an account/, f);
  }
  assert.match(read("app/privacy/page.tsx").replace(/\s+/g, " "), /shows us your name, PayPal email address and country/);
  // A price that is only going to start later must not be announced beside a full price.
  assert.equal(launchOffer("2027-01-10", new Date("2027-01-09T12:00:00Z"), true), null);
  assert.match(launchOffer("2027-01-10", new Date("2027-01-09T21:00:00Z"), true) ?? "", /from 10 January 2027 to 6 February 2027/);
  assert.match(launchOffer("2027-01-10", new Date("2027-01-09T12:00:00Z"), false) ?? "", /from 10 January 2027/);
});

check("honest words, and every card's surface is on the closed list", () => {
  const all = JSON.stringify([PRO_PACKS, PRO_SPENDS, PRO_MOMENTS, proFaqs(true), proFaqs(false)]) + drawn.map((f) => noComments(read(f))).join("\n");
  assert.doesNotMatch(all, /get hired|land (the|a|your) job|guarantee|dream job|hurry|limited time|last chance|ends soon|act now|most popular|best value|trusted by|\bresumes?\b(?!-)/i);
  for (const [id, m] of Object.entries(PRO_MOMENTS)) assert.ok((PRO_SURFACES as readonly string[]).includes("surface" in m ? m.surface : id), id);
});

console.log(`\nMakeMyCV Pro: ${done} checks passed`);
