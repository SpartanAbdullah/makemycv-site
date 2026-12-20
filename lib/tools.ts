/**
 * The free tools, once (6A, 2026-12-20).
 *
 * The footer and the "More free UAE career tools" strip each kept a list of
 * their own and the two had drifted: the footer had the cover letter and the
 * job-ads study but no JD Match; the strip had JD Match but neither of the
 * other two. Both read this list now, so a tool that is added or renamed
 * shows in both places, under one name. `scripts/check-tool-inventory.ts`
 * (part of `npm test`) fails if either place stops reading it.
 *
 * `blurb` is the line under the title in the strip. It states what the tool
 * does, in the words its own page already uses: no new claim is made here.
 * `footerCtaId` is the `cta_click` id the footer link has always carried; a
 * tool without one was never tracked from the footer and still is not.
 */
export type FreeToolEntry = {
  id:
    | "cv_maker_dubai"
    | "checker"
    | "jd_match"
    | "cover_letter"
    | "examples"
    | "study"
    | "gratuity"
    | "notice"
    | "leave"
    | "resignation";
  href: string;
  title: string;
  blurb: string;
  footerCtaId?: string;
};

export const FREE_TOOLS: readonly FreeToolEntry[] = [
  {
    id: "cv_maker_dubai",
    href: "/free-cv-maker-dubai",
    title: "Free CV Maker for Dubai",
    blurb: "UAE-format CV, 14 templates, no sign-up.",
  },
  {
    id: "checker",
    href: "/resume-checker",
    title: "ATS CV Checker",
    blurb: "40+ UAE-tuned checks in about a minute.",
    footerCtaId: "footer_ats_checker",
  },
  {
    id: "jd_match",
    href: "/jd-match",
    title: "JD Match",
    blurb: "Match your CV to any UAE job ad.",
  },
  {
    id: "cover_letter",
    href: "https://app.makemycv.ae/cover-letter",
    title: "Cover Letter",
    blurb: "A cover letter written from your CV.",
    footerCtaId: "footer_cover_letter",
  },
  {
    id: "examples",
    href: "/cv-examples-uae",
    title: "UAE CV Examples",
    blurb: "Weak vs strong bullets, six sectors.",
  },
  {
    id: "study",
    href: "/uae-job-ads-study",
    title: "UAE Job Ads Study",
    blurb: "What 300 UAE job ads ask for.",
  },
  {
    id: "gratuity",
    href: "/gratuity-calculator",
    title: "Gratuity Calculator",
    blurb: "Your end-of-service benefit.",
  },
  {
    id: "notice",
    href: "/notice-period-calculator",
    title: "Notice Period Calculator",
    blurb: "Notice days and pay in lieu.",
  },
  {
    id: "leave",
    href: "/annual-leave-calculator",
    title: "Annual Leave Calculator",
    blurb: "Entitlement and unused-leave payout.",
  },
  {
    id: "resignation",
    href: "/resignation-letter-generator",
    title: "Resignation Letter Generator",
    blurb: "A compliant letter in under a minute.",
  },
];
