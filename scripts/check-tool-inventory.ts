/**
 * The footer and the "More free UAE career tools" strip show the same tools
 * (6A, 2026-12-20). Both must read lib/tools.ts, and neither may keep a list
 * of its own. Part of `npm test`.
 */
import fs from "node:fs";
import path from "node:path";
import { FREE_TOOLS } from "../lib/tools";

const failures: string[] = [];
const check = (ok: boolean, label: string) => {
  if (!ok) failures.push(label);
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}`);
};
const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file), "utf8");

const footer = read("components/Footer.tsx");
const strip = read("components/seo/CareerToolLinks.tsx");

check(/FREE_TOOLS\.map\(/.test(footer), "the footer builds its tool links from lib/tools.ts");
check(/FREE_TOOLS\.map\(/.test(strip), "the tools strip builds its cards from lib/tools.ts");
for (const tool of FREE_TOOLS) {
  check(!footer.includes(`"${tool.href}"`), `the footer does not list ${tool.href} by hand`);
  check(!strip.includes(`"${tool.href}"`), `the strip does not list ${tool.href} by hand`);
}

check(new Set(FREE_TOOLS.map((t) => t.href)).size === FREE_TOOLS.length, "no tool is listed twice");
check(new Set(FREE_TOOLS.map((t) => t.title)).size === FREE_TOOLS.length, "no two tools share a name");
check(FREE_TOOLS.every((t) => t.title.trim() && t.blurb.trim()), "every tool has a name and a line");
for (const id of ["checker", "jd_match", "cover_letter", "examples", "study", "gratuity", "notice", "leave", "resignation", "cv_maker_dubai"]) {
  check(FREE_TOOLS.some((t) => t.id === id), `${id} is on the list`);
}
// A site path on the list must be a page of this site.
for (const tool of FREE_TOOLS.filter((t) => t.href.startsWith("/"))) {
  check(fs.existsSync(path.join(process.cwd(), "app", tool.href.slice(1), "page.tsx")), `${tool.href} is a page of this site`);
}
// The strip has an icon for every tool (a missing one renders nothing).
for (const tool of FREE_TOOLS) {
  check(new RegExp(`\\b${tool.id}:`).test(strip), `the strip has an icon for ${tool.id}`);
}

// Build and check at the same weight: one class string for both buttons.
const pair = read("components/seo/BuildOrCheck.tsx");
check((pair.match(/className=\{BUTTON\}/g) ?? []).length === 2, "the build and check buttons share one style");
for (const file of ["components/tools/CalculatorShared.tsx", "app/uae-job-ads-study/page.tsx"]) {
  check(read(file).includes("<BuildOrCheckButtons"), `${file} offers build and check together`);
}
check(read("app/cv-examples-uae/page.tsx").includes("<BuildOrCheck"), "the examples index has the mid-page card");
check(read("content/blog/ats-cv-checklist-uae.mdx").includes("<BuildOrCheck"), "the ATS checklist has the mid-page card");

// The copy button always says to replace the figures.
const copy = read("components/ui/CopyLineButton.tsx");
check(copy.includes("replace the figures with your own"), "the copy button says to replace the figures");
for (const file of ["app/cv-examples-uae/page.tsx", "app/cv-examples-uae/[role]/page.tsx"]) {
  check(read(file).includes("<CopyLineButton"), `${file} has a copy button on its strong bullets`);
}

if (failures.length > 0) {
  console.error(`\ncheck-tool-inventory: ${failures.length} check(s) FAILED`);
  process.exit(1);
}
console.log("\ncheck-tool-inventory: all checks passed.");
