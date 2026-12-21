/**
 * Taking what was entered on one page to the next (6B). See lib/carry.ts.
 * Part of `npm test`.
 */
import fs from "node:fs";
import path from "node:path";
import {
  BUILDER_ORIGIN,
  builderCarryUrl,
  isLetterScenario,
  noticeCarryWord,
  parseNoticeCarry,
} from "../lib/carry";
import { ROLE_EXAMPLES } from "../lib/cv-role-examples";

const failures: string[] = [];
const check = (ok: boolean, label: string, detail?: unknown) => {
  if (!ok) failures.push(label);
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${!ok && detail !== undefined ? ` — ${JSON.stringify(detail)}` : ""}`);
};
const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file), "utf8");

// The word in the address.
check(BUILDER_ORIGIN === "https://app.makemycv.ae", "a message is addressed to the builder's origin", BUILDER_ORIGIN);
check(builderCarryUrl("role_nurse") === "https://app.makemycv.ae/builder?carry=role_nurse", "a role's link", builderCarryUrl("role_nurse"));
check(
  builderCarryUrl("notice_30", "uaeEssentials") === "https://app.makemycv.ae/builder?step=uaeEssentials&carry=notice_30",
  "a notice period's link opens the UAE Essentials step",
  builderCarryUrl("notice_30", "uaeEssentials"),
);
check(noticeCarryWord(14) === "notice_14" && noticeCarryWord(30) === "notice_30" && noticeCarryWord(60) === "notice_60" && noticeCarryWord(90) === "notice_90", "the four notice periods the builder has an option for");
check(noticeCarryWord(45) === null && noticeCarryWord(0) === null && noticeCarryWord(31) === null, "any other notice period carries nothing");
for (const r of ROLE_EXAMPLES) {
  check(/^[a-z-]+$/.test(r.slug), `role slug "${r.slug}" is letters and hyphens only`);
}

// Notice calculator → letter.
const good = JSON.stringify({ v: 1, scenario: "standard", contractDays: "60", startDate: "2027-01-10" });
check(JSON.stringify(parseNoticeCarry(good)) === JSON.stringify({ scenario: "standard", contractDays: "60", startDate: "2027-01-10" }), "a stored notice is read back");
check(parseNoticeCarry(JSON.stringify({ v: 1, scenario: "probation-resign-leave", contractDays: "30", startDate: "" }))?.startDate === "", "no start date is allowed");
for (const [label, raw] of [
  ["nothing stored", null],
  ["not JSON", "{"],
  ["another version", JSON.stringify({ v: 2, scenario: "standard", contractDays: "30", startDate: "" })],
  ["an employer ending the contract", JSON.stringify({ v: 1, scenario: "probation-employer", contractDays: "30", startDate: "" })],
  ["days that are not a number", JSON.stringify({ v: 1, scenario: "standard", contractDays: "thirty", startDate: "" })],
  ["a date that is not a date", JSON.stringify({ v: 1, scenario: "standard", contractDays: "30", startDate: "tomorrow" })],
  ["text where a field should be", JSON.stringify({ v: 1, scenario: "standard", contractDays: "30", startDate: "<script>" })],
] as const) {
  check(parseNoticeCarry(raw) === null, `ignored: ${label}`);
}
check(isLetterScenario("standard") && !isLetterScenario("probation-employer"), "the letter covers resignations only");

// The stored notice holds no name, title or company.
const lib = read("lib/carry.ts");
const noticeType = lib.slice(lib.indexOf("export type NoticeCarry"), lib.indexOf("/** Is this a situation"));
check(!/name|title|company|email|phone/i.test(noticeType), "the stored notice has no personal field");

// Personal details never go into an address, a cookie or storage.
check(!/postMessage\([^)]*["']\*["']/.test(lib), "no message is posted to '*'");
check(/event\.origin !== BUILDER_ORIGIN \|\| event\.source !== tab/.test(lib), "the answer goes only to the tab that was opened, at the builder's origin");
const handoff = lib.slice(lib.indexOf("export function openBuilderWithDetails"));
check(!/searchParams|sessionStorage|localStorage|document\.cookie|encodeURIComponent/.test(handoff), "the details are not put in an address, a cookie or storage");
check(/builderCarryUrl\("letter"\)/.test(handoff), "the address opened says only 'letter'");

const letter = read("components/tools/ResignationLetterGenerator.tsx");
check(/openBuilderWithDetails\(\{ fullName, jobTitle, company: companyName \}\)/.test(letter), "the letter hands over the name, job title and company, nothing else");
check(/Start my CV with my name, job title and company/.test(letter), "the button says what it carries");
check(/not put\s+in the web address and are not sent to a server/.test(letter.replace(/\s+/g, " ")), "the page says how the details travel");
check(!/data-(cta|tool)[a-z-]*=\{[^}]*(fullName|jobTitle|companyName)/.test(letter), "no tracking attribute holds a typed value");

// Where each path is wired.
check(read("components/tools/NoticePeriodCalculator.tsx").includes("writeNoticeCarry("), "the notice calculator stores the notice on the press of its link");
check(read("app/cv-examples-uae/[role]/page.tsx").includes("builderCarryUrl(`role_${example.slug}`)"), "a role page carries its job title");
check(read("app/free-cv-maker-dubai/page.tsx").includes('builderCarryUrl("city_dubai")'), "the Dubai page carries the city");
check(read("components/cv-maker-dubai/CvMakerHero.tsx").includes('builderCarryUrl("city_dubai")'), "the Dubai page's hero carries the city");
for (const file of ["app/jd-match/page.tsx", "components/jd-match/JdMatchFinalCTA.tsx"]) {
  check(read(file).includes('href="https://app.makemycv.ae/jd-match"'), `${file}: "Build & match" opens the app's JD Match screen`);
}

if (failures.length > 0) {
  console.error(`\ncheck-carry: ${failures.length} check(s) FAILED`);
  process.exit(1);
}
console.log("\ncheck-carry: all checks passed.");
