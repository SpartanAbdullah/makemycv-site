/**
 * Which MakeMyCV Pro card a page gets (23 Dec 2026). The rule: one card for
 * each page, chosen by what the reader came for, with its own words and its
 * own example, after the free answer. The words are in lib/pro/moments.ts and
 * the examples in lib/pro/threads.ts, both shared with the app.
 *
 * A new article lands on "blog" until it is given a better one here.
 * scripts/check-pro.ts fails on a slug that is not an article.
 */
import type { ProMomentId } from "./pro/moments";
import type { ProThreadId } from "./pro/threads";

const ARTICLES: Partial<Record<ProMomentId, readonly string[]>> = {
  // How screening reads a CV, and why one is passed over.
  blog_ats: ["ats-cv-checklist-uae", "uae-cv-mistakes", "why-cv-ignored-dubai", "professional-summary-examples-uae-cv", "skills-vs-degrees-uae-cv"],
  blog_letter: ["cover-letter-for-uae-jobs", "linkedin-profile-uae-jobs"],
  blog_abroad: ["adapt-indian-cv-for-uae-jobs", "adapt-pakistani-cv-for-uae-jobs", "cv-for-dubai-jobs-from-kenya-nigeria", "cv-for-dubai-jobs-from-nepal", "expat-cv-uae-guide", "first-time-ofw-cv-uae"],
  blog_search: ["how-to-get-a-job-in-dubai-2026", "uae-hiring-season-september", "uae-sectors-hiring-2026", "nafis-salary-support-september-2026", "career-change-cv-uae"],
  blog_ai: ["can-chatgpt-write-cv", "ai-skills-on-cv-uae", "best-cv-writers-uae"],
  blog_nurse: ["nursing-cv-uae"],
  blog_hotel: ["hospitality-cv-uae"],
};
export const PRO_ARTICLES = ARTICLES;

export const proCardForPost = (slug: string): ProMomentId =>
  (Object.entries(ARTICLES).find(([, slugs]) => slugs?.includes(slug))?.[0] as ProMomentId | undefined) ?? "blog";

/** The example on a role page is that role's own. */
export const PRO_ROLE_THREADS: Record<string, ProThreadId> = {
  accountant: "accountant",
  "sales-executive": "sales",
  "customer-service-agent": "service",
  nurse: "nurse",
  "civil-engineer": "engineer",
  "hr-officer": "hr",
  "logistics-coordinator": "logistics",
  receptionist: "office",
  "real-estate-agent": "property",
  "hotel-front-desk-agent": "hotel",
};

export const PRO_TOOL_CARDS = {
  gratuity: "tool_end",
  notice: "tool_notice",
  leave: "tool_leave",
  resignation: "tool_resignation",
} as const satisfies Record<string, ProMomentId>;
