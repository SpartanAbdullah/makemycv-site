/**
 * Where the site may ask for a tip (owner, 24 Dec 2026): `npm run test:support`.
 * The rule and the words are in lib/support/tip.ts, a copy of the app's file.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { isPaidPage } from "../lib/support/paidPages";
import { KOFI_URL, SUPPORT_LABEL, TIP_PLACES } from "../lib/support/tip";

const root = path.join(__dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8").replace(/\r\n/g, "\n");
const code = (p: string) => read(p).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
const walk = (dir: string): string[] =>
  fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : []));
const all = ["app", "components", "lib"].flatMap(walk);
let done = 0;
const check = (name: string, fn: () => void) => {
  fn();
  done += 1;
  console.log(`  ok  ${name}`);
};

check("the link stands in the footer and on /about, and nowhere else", () => {
  const uses = all.flatMap((f) => [...code(f).matchAll(/<SupportLink\b[^>]*?place="(\w+)"/g)].map((m) => `${f} ${m[1]}`)).sort();
  assert.deepEqual(uses, ["app/about/page.tsx about", "components/Footer.tsx footer"]);
  assert.deepEqual(all.filter((f) => /from "[^"]*\/SupportLink"/.test(read(f))).sort(), ["app/about/page.tsx", "components/Footer.tsx"], "whatever name it is imported under");
  // Any other way to ask: the address itself, its constants, or the cups of the /support page.
  const asks = all.filter((f) => /ko-fi\.com|paypal\.me|\b(KOFI_URL|PAYPAL_URL|TipJar|KarakPicker)\b/.test(code(f))).sort();
  assert.deepEqual(asks, [
    "app/support/page.tsx",
    "components/KarakPicker.tsx",
    "components/TipJar.tsx",
    "components/home/RatingsProof.tsx",
    "components/support/SupportLink.tsx",
    "lib/support/tip.ts",
  ]);
  assert.equal(SUPPORT_LABEL, "Support the free builder");
  assert.equal(KOFI_URL, "https://ko-fi.com/makemycv_ae");
  assert.deepEqual([...TIP_PLACES], ["post_export", "footer", "about"]);
});

check("the way to /support is in the footer and on /about; a page that sells has neither", () => {
  const links = all.filter((f) => /["'`]\/support["'`]/.test(code(f))).sort();
  // Beside the two links: the sitemap, the page itself, and the list of pages without the exit card.
  assert.deepEqual(links, ["app/about/page.tsx", "app/sitemap.ts", "app/support/page.tsx", "components/ExitFollowCard.tsx", "components/Footer.tsx"]);
  const footer = code("components/Footer.tsx");
  assert.equal([...footer.matchAll(/["'`]\/support["'`]/g)].length, 1, "one way there in the footer, not also in a list of pages");
  assert.match(code("components/support/FreePagesOnly.tsx"), /return isPaidPage\(usePathname\(\)\) \? otherwise : children;/);
  for (const what of ['<SupportLink place="footer"', 'href="/support"']) {
    const at = footer.indexOf(what);
    assert.ok(footer.lastIndexOf("<FreePagesOnly", at) > footer.lastIndexOf("</FreePagesOnly>", at), what);
  }
  for (const p of ["/pro", "/terms", "/refunds", "/human-cv-review"]) {
    assert.ok(isPaidPage(p), p);
    assert.ok(fs.existsSync(path.join(root, "app", p, "page.tsx")), `${p} must be a page of its own`);
  }
  for (const p of ["/", "/about", "/support", "/resume-checker", "/credits", "/pro/missing"]) assert.ok(!isPaidPage(p), p);
});

check("a tip is told apart from Pro, and nothing says there will never be a paid part", () => {
  assert.match(read("app/support/page.tsx"), /a tip buys no credits and no pack/);
  for (const f of ["app/about/page.tsx", "app/support/page.tsx", "components/home/FAQ.tsx", "components/resume-checker/ResumeCheckerFAQ.tsx"]) assert.match(read(f), /MakeMyCV Pro/, f);
  for (const f of [...all, "content/llms.txt"]) assert.doesNotMatch(code(f), /never a paywall|no paid tier, no premium|MakeMyCV Pro, \$\{|Will there be a paid version later|tips are optional|keeps MakeMyCV free for everyone/i, f);
});

check("the supporter's message on the home page is as it was typed, with the name and the link", () => {
  const proof = read("components/home/RatingsProof.tsx");
  assert.match(proof, /quote: "Helped me to create an ATS compliant CV\.",\n\s*name: "Mohamed Shazin",\n\s*source: "https:\/\/ko-fi\.com\/makemycv_ae",/);
  assert.match(proof, /href=\{SUPPORTER\.source\}/);
  assert.equal(all.filter((f) => read(f).includes("Shazin")).length, 1, "and on no other page");
});

console.log(`check-support: ${done} checks passed`);
