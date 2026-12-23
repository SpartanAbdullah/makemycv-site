/**
 * The feedback and review ask on the site (23 Dec 2026): `npm run test:feedback`.
 *
 * lib/feedback/ask.ts and components/feedback/{FeedbackLine,FeedbackSeen}.tsx
 * are copies of the app's files, where the full test lives. This one holds
 * what can go wrong on this side.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { FEEDBACK_COPY, FEEDBACK_MAILTO, REVIEW_URL, reviewUrl } from "../lib/feedback/ask";

const root = path.join(__dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8").replace(/\r\n/g, "\n");
let done = 0;
const check = (name: string, fn: () => void) => {
  fn();
  done += 1;
  console.log(`  ok  ${name}`);
};

check("one quiet line in the footer, on /about and on /pro, and nowhere else", () => {
  const uses: string[] = [];
  const walk = (dir: string) => {
    for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (p.endsWith(".tsx") && !p.startsWith("components/feedback/")) for (const m of read(p).matchAll(/<FeedbackLine\s+surface="(\w+)"/g)) uses.push(`${p} ${m[1]}`);
    }
  };
  walk("app");
  walk("components");
  assert.deepEqual(uses.sort(), ["app/about/page.tsx about", "app/pro/page.tsx pro_page", "components/Footer.tsx footer"]);
});

check("the owner's words, and a draft to our own address", () => {
  assert.equal(`${FEEDBACK_COPY.title} ${FEEDBACK_COPY.body}`, "Did MakeMyCV help? Tell us what worked — and what annoyed you. We read every email.");
  assert.ok(FEEDBACK_MAILTO.startsWith("mailto:hello@makemycv.ae?subject=My%20MakeMyCV%20experience&body="));
});

check("no review address, no review link; no form, no request", () => {
  assert.equal(reviewUrl(undefined), null);
  assert.equal(reviewUrl("http://example.test/"), null);
  const src = read("components/feedback/FeedbackLine.tsx");
  assert.match(src, /\{REVIEW_URL && \(/);
  assert.doesNotMatch(src + read("lib/feedback/ask.ts"), /fetch\(|sendBeacon|<form|<input|<textarea/);
});

console.log(`\nFeedback ask: ${done} checks passed${REVIEW_URL ? "" : " (NEXT_PUBLIC_REVIEW_URL is empty: no review link is drawn)"}`);
