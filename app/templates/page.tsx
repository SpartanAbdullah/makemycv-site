import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { AiAnswer } from "@/components/seo/AiAnswer";
import { CheckCircle2, XCircle } from "lucide-react";
import { getAllTemplates } from "@/lib/templates";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCTA } from "@/components/home/FinalCTA";
import { TemplateGrid } from "@/components/templates/TemplateGrid";
import { ReadNext } from "@/components/seo/ReadNext";

// Phase B0 — branded "Quick Answer" for AI search. Reconciled with the real
// app template set (Phase B-T): all 14 templates, honest ATS-Friendly vs
// Design-led framing. This page has no other FAQPage, so <AiAnswer/> emits
// its own single-Q FAQPage.
const templatesAiAnswer = {
  q: "Which CV template should I use for UAE jobs?",
  lead: "MakeMyCV offers 14 free CV templates built for the UAE job market.",
  a: "MakeMyCV offers 14 free CV templates built for the UAE job market. For online portals, pick an ATS-Friendly single-column layout — Classic for corporate, finance and government roles, ATS Clean or Harvard for fresh graduates, Chronicle for a timeline of your career, or Professional. Design-led layouts like Modern and Executive suit direct email to a recruiter. All include UAE fields such as visa status, and most layouts work with or without a photo (Harvard and Professional never print one).",
};

/* Rewritten 2026-08-10 (Search Console audit): `cv template uae` earns 14
   impressions at position 4.6 and zero clicks. Leads with "Free" + "UAE" and
   fronts the count, which the old title buried. */
export const metadata = buildPageMetadata({
  title: "Free UAE CV Templates — 14 ATS Formats",
  description:
    "14 free CV templates for Dubai & UAE jobs — ATS-friendly single-column layouts and design-led formats, with or without a photo. No sign-up.",
  path: "/templates",
});

export default function TemplatesPage() {
  const templates = getAllTemplates();

  return (
    <>
      {/* Hero */}
      <section className="bg-paper py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            Templates
          </p>
          <h1 className="mt-4 font-display text-[36px] font-bold leading-[1.1] tracking-tight-2 text-ink md:text-[44px]">
            All {templates.length} CV templates,
            <br />
            <span className="text-accent">built for the UAE job market.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Real captures from the builder — the same templates you download,
            all free, no watermark. Most layouts work with or without a
            photo: upload once, choose per application. Harvard and
            Professional never print one.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted">
            Single-column layouts carry the ATS-Friendly badge, design-led
            layouts shine when you email a recruiter directly, and the newest
            additions are labelled New. Uploading to a portal? Flip a photo
            template to <span className="font-semibold">Without</span> — the
            layout stays the same.
          </p>
        </div>
      </section>

      {/* Branded quick answer (Phase B0) — leads with "MakeMyCV", names the
          templates and who each suits. Emits its own FAQPage. */}
      <AiAnswer
        question={templatesAiAnswer.q}
        lead={templatesAiAnswer.lead}
        answer={templatesAiAnswer.a}
      />

      {/* Templates Grid — preview-first, minimal chrome */}
      <section className="bg-paper-2 py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          {/* Keeps the h1 > h2 > h3 outline (card names are h3s). */}
          <h2 className="sr-only">Choose your template</h2>

          <TemplateGrid
            templates={templates.map((t) => ({
              slug: t.slug,
              name: t.name,
              positioning: t.positioning,
              thumbnail: t.thumbnail,
              tags: [...t.tags],
            }))}
          />

        </div>
      </section>

      {/* ATS Explainer */}
      <section className="bg-paper py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="ATS explained"
            title="What ATS is — and why it matters for UAE applications."
          />
          <div className="mt-12 grid items-start gap-10 md:grid-cols-2">
            <div className="text-sm leading-relaxed text-ink-2">
              {/* Reworded 2026-12: this paragraph named four employers and
                  said flatly that they filter CVs with an ATS and that a
                  badly formatted CV "gets rejected automatically". No
                  employer is named here, and the wording now follows the
                  ATS checklist post (many do; the software ranks and
                  filters, it does not usually reject on its own). */}
              <p>
                Many UAE employers, especially larger ones, screen CVs with
                software before a person reads them. That software is called
                an Applicant Tracking System (ATS). The{" "}
                <Link
                  href="/blog/ats-cv-checklist-uae"
                  className="font-semibold text-accent underline-offset-4 hover:underline"
                >
                  ATS CV checklist
                </Link>{" "}
                explains how the screening works.
              </p>
              <p className="mt-4">
                An ATS reads your CV as plain text, looks for the job&apos;s
                keywords and for standard section headers, and ranks or
                filters applications. It doesn&apos;t usually reject a CV on
                its own. But tables, graphics and unusual fonts can make a CV
                read badly, so it ranks low and may never be seen by a person.
              </p>
              <p className="mt-4">
                That&apos;s why the badge on each template above matters:
                single-column layouts use the structure ATS software
                generally reads reliably, while design-led layouts are best
                sent straight to a recruiter&apos;s inbox, where a human reads
                first. No template can guarantee a result, because each
                employer sets up its ATS differently. You can check how your
                current CV reads with the{" "}
                <Link
                  href="/resume-checker"
                  className="font-semibold text-accent underline-offset-4 hover:underline"
                >
                  free ATS CV checker
                </Link>
                .
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-xl border border-red-200/70 bg-red-50/50 p-6">
                <p className="mb-3 flex items-center gap-2 font-bold text-red-600">
                  <XCircle size={18} className="text-red-500" /> Can trip up ATS
                </p>
                <ul className="space-y-1 text-xs text-red-700/90">
                  <li>&bull; Tables and multi-column layouts</li>
                  <li>&bull; Graphics, icons, and logos</li>
                  <li>&bull; Unusual or decorative fonts</li>
                  <li>&bull; Missing section headers</li>
                </ul>
              </div>
              <div className="rounded-xl border border-accent/25 bg-accent-soft p-6">
                <p className="mb-3 flex items-center gap-2 font-bold text-accent-deep">
                  <CheckCircle2 size={18} className="text-accent" /> Parses cleanly
                </p>
                <ul className="space-y-1 text-xs text-ink-2">
                  <li>&bull; Clean text formatting</li>
                  <li>&bull; Standard section headers</li>
                  <li>&bull; Keyword-friendly structure</li>
                  <li>&bull; Consistent date formats</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion close — the browse page must not dead-end at the ATS
          fear panel; same green band the homepage funnels into. */}
      {/* B5 — format, photo and ATS guides: the decisions people make while
          choosing a template. */}
      <ReadNext
        className="bg-paper-2"
        slugs={[
          "cv-format-uae-2026",
          "should-cv-have-photo-uae",
          "uae-cv-mistakes",
        ]}
      />
      <FinalCTA ctaId="templates_final_build_cv" />
    </>
  );
}
