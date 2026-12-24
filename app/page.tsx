import { buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageSchema } from "@/lib/seo-schema";
import { AiAnswer } from "@/components/seo/AiAnswer";
import { CareerToolLinks } from "@/components/seo/CareerToolLinks";
import { ReadNext } from "@/components/seo/ReadNext";
import { HeroSection } from "@/components/home/HeroSection";
import { homepageFaqs, HomepageFAQ } from "@/components/home/FAQ";
import { TemplateShowcase } from "@/components/home/TemplateShowcase";
import { ProblemSolution } from "@/components/home/ProblemSolution";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ApplyToJob } from "@/components/home/ApplyToJob";
import { ProSection } from "@/components/home/ProHome";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SocialSection } from "@/components/home/SocialSection";
import { RatingsProof } from "@/components/home/RatingsProof";

// All sections render server-side directly. next/dynamic was dropped in the
// 2026-07 redesign: these are static server components (near-zero client JS),
// so code-splitting bought nothing — and its loading skeletons broke once the
// sections gained a client child (Reveal), because dynamic server modules
// with client references never resolve their suspense boundaries client-side
// in Next 16.1. Direct SSR also removes the skeleton/CLS bookkeeping.

// Phase B0 — the branded "Quick Answer" for AI search engines. Leads with the
// brand name, entity/geo-dense, ~60 words. Rendered near the top of the page
// (see <AiAnswer/> below) AND folded into the page FAQPage so the page ships a
// single FAQPage entity whose first Q is this answer.
const homeAiAnswer = {
  q: "What is MakeMyCV?",
  lead: "MakeMyCV is a free, ATS-friendly CV builder and checker for the UAE and GCC job market.",
  a: "MakeMyCV is a free, ATS-friendly CV builder and checker for the UAE and GCC job market. It serves job seekers, fresh graduates, mid-career professionals and executives targeting roles in Dubai, Abu Dhabi, Sharjah and across the Gulf, with UAE-specific fields (visa status, nationality, notice period), ATS-readable formatting and recruiter-friendly structure. No sign-up, no paywall.",
};

/* Title/description rewritten 2026-08-10 (GA4 + Search Console audit). The site
   already ranks 1.0–1.7 for `dubai resume maker`, `cv maker uae format` and
   `dubai format cv maker free` and earned ZERO clicks on them — a snippet
   problem, not a ranking problem. Two deliberate changes:
     - "Maker", not "Builder". Every converting query uses "maker"
       (`cv maker for dubai jobs` converts at 20%, `uae cv maker free` at 10.7%);
       nothing ranking here says "builder".
     - Leads with "Free" + the UAE/Dubai qualifier, which is what the converting
       queries all contain.
   We do NOT optimise for the bare brand name — see
   makemycv-brand-disambiguation.

   ── title.absolute is REQUIRED here; do not "simplify" it to a plain string ──
   A previous comment on this block claimed the layout template appends
   " | MakeMyCV.ae" to this page. IT DOES NOT. Next.js does not apply a
   layout's `title.template` to the page in the SAME route segment, and
   app/page.tsx sits beside app/layout.tsx in the root segment. Every child
   segment (/templates, /blog, …) does get the suffix; the homepage never did.
   Verified 2026-08-11 against production HTML and a local build — the live
   homepage rendered `<title>Free CV Maker for UAE Jobs — Dubai CV Format</title>`
   with no brand token anywhere in the title or the H1.

   That mattered: this is the one page Google must resolve for the navigational
   query "makemycv", which we are losing to the unrelated makemycv.com.
   `absolute` bypasses the template so the brand can lead the string. Keep the
   full rendered title ≤60 chars — there is no suffix to budget for.

   ── 2026-12-20 (owner + Muse brief) ──
   Search Console, UAE, 20 Nov–17 Dec against the 28 days before: the home
   page's "format" searches kept their position (3.6 against 3.5) and their
   impressions (2,401 against 2,393) and brought 57 clicks against 109. A
   snippet problem again. The title now leads with the search ("UAE CV Format
   2026") and says what competitors do not offer: no sign-up. The description
   leads with free download, no sign-up, no watermark, no paywall. Each of
   those is true of the builder today; if one stops being true (an account
   needed to download, a mark on the free PDF, a paid step at download) this
   string changes in the same release.
   Known trade-offs, accepted in the brief: the brand is at the end, not the
   start, and the title is 65 characters, so Google may cut it. "2026" needs
   changing in January 2027. No other page's title changed in this release:
   the rest are staggered so each change can be read by itself. */
export const metadata = buildPageMetadata({
  title: "UAE CV Format 2026: Free ATS CV Builder, No Sign-Up | MakeMyCV.ae",
  titleAbsolute: true,
  description:
    "Build and download free — no sign-up, no watermark, no paywall at download. Visa status, nationality and notice period built in. ATS-ready UAE CV format.",
  path: "/",
});

// Organization + WebSite + WebApplication are all emitted site-wide from
// app/layout.tsx. This page deliberately adds no entity nodes — re-emitting
// the builder here would duplicate @id #webapp on the homepage.

// FAQPage mirrors the visible Q/As on the page. The branded quick answer
// (rendered in <AiAnswer/>) is the first entity; the rest come from the
// visible <HomepageFAQ />. Every Q/A here is present in the server HTML.
const homepageFaqSchema = faqPageSchema([
  { q: homeAiAnswer.q, a: homeAiAnswer.a },
  ...homepageFaqs,
]);

// The Pro section names the launch offer only between its two dates.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageFaqSchema} />
      {/* Social proof: ONLY real, first-party, consented — see RatingsProof,
          which renders nothing until 25+ one-tap ratings exist. Hard rule
          stands: no fabricated user counts, no placeholder testimonials. */}
      <HeroSection />
      <AiAnswer
        question={homeAiAnswer.q}
        lead={homeAiAnswer.lead}
        answer={homeAiAnswer.a}
        emitSchema={false}
      />
      <TemplateShowcase />
      <ProblemSolution />
      <FeatureGrid />
      <HowItWorks />
      {/* About the free builder, so it stands before the job pack and Pro,
          never beside them: it is not proof for something nobody has bought. */}
      <RatingsProof />
      {/* The way in to the application pack (tailored CV, cover letter,
          recruiter message) on the app's JD Match. It follows "How it works"
          because it is the step after the CV exists. Copy rules are in the
          component. */}
      <ApplyToJob />
      <ProSection now={new Date()} />
      {/* Free-tools discovery strip — the GEO landing pages (calculators,
          checker, examples) get a visible home from the homepage, not just
          the footer. Same component the tool pages use for cross-linking. */}
      <CareerToolLinks currentPath="/" ctaIdPrefix="home" />
      {/* B5 — three guides that answer the questions a first-time visitor
          brings to a UAE CV builder: format, how-to, and whether ATS is real.
          does-dubai-use-ats was merged into ats-cv-checklist-uae on 2026-12-05. */}
      <ReadNext
        slugs={[
          "cv-format-uae-2026",
          "how-to-make-cv-for-job-in-uae",
          "ats-cv-checklist-uae",
        ]}
      />
      <HomepageFAQ />
      {/* Social follow — the one intentionally-client section on the page
          (framer-motion floating icons). LinkedIn + Instagram only for now. */}
      <SocialSection />
      <FinalCTA />
    </>
  );
}
