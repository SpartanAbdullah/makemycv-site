import { JsonLd } from "@/components/seo/JsonLd";
import { FeedbackLine } from "@/components/feedback/FeedbackLine";
import { ProPage } from "@/components/pro/ProPage";
import { PRO_OPEN } from "@/lib/config/proState";
import { proFaqs } from "@/lib/pro/content";
import { buildPageMetadata } from "@/lib/seo";
import { faqPageSchema } from "@/lib/seo-schema";

// MakeMyCV Pro (22 Dec 2026). The words, prices and the example live in
// lib/pro/content.ts, the page in components/pro/ProPage.tsx; both are the
// same files as in makemycv-app. This route adds the address, the title and
// the FAQ schema, which is built from the questions printed on the page.
//
// No Offer or Product schema while packs are not on sale: a search engine
// must not show a price for something nobody can buy.
export const metadata = buildPageMetadata({
  title: "MakeMyCV Pro: Your CV Tailored to Each Job",
  description:
    "MakeMyCV Pro rewords your CV for each job ad and writes the cover letter and recruiter message to match. One-time packs, no subscription. The CV builder stays free.",
  path: "/pro",
  // Its own picture (scripts/generate-pro-og.mjs): the headline and one line before and after.
  image: "/og/pro.png",
});

// The launch offer has a first and a last day, so the page is made again every hour.
export const revalidate = 3600;

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageSchema(proFaqs(PRO_OPEN))} />
      <ProPage now={new Date()} />
      <FeedbackLine
        surface="pro_page"
        className="mx-auto max-w-2xl px-5 py-8 text-center text-sm leading-relaxed text-ink-2"
        linkClassName="inline-flex min-h-11 items-center font-semibold text-accent-deep underline underline-offset-2 hover:decoration-2"
      />
    </>
  );
}
