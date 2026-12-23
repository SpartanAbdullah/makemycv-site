import Link from "next/link";
import { BuildOrCheck } from "@/components/seo/BuildOrCheck";
import { CopyLineButton } from "@/components/ui/CopyLineButton";
import { ArrowRight, FileCheck2, ScanSearch, X, Check } from "lucide-react";
import { buildPageMetadata, APP_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { AiAnswer } from "@/components/seo/AiAnswer";
import { ReadNext } from "@/components/seo/ReadNext";
import { ProBand } from "@/components/pro/ProBand";
import { faqPageSchema } from "@/lib/seo-schema";
import { ROLE_EXAMPLES, rolePath } from "@/lib/cv-role-examples";

export const metadata = buildPageMetadata({
  title: "UAE CV Examples by Sector",
  description:
    "Before/after CV bullet rewrites for six UAE sectors and ten job titles, from accountant to nurse. See how to add AED figures, scale and UAE context.",
  path: "/cv-examples-uae",
});

// Branded quick answer (B0 pattern), folded into the page FAQPage below.
const aiAnswer = {
  q: "What does a strong CV bullet look like for UAE jobs?",
  lead: "MakeMyCV's UAE CV examples show weak-to-strong bullet rewrites for six sectors",
  a: "MakeMyCV's UAE CV examples show weak-to-strong bullet rewrites for six sectors — banking and DIFC finance, executive, tech, healthcare, oil and gas, and sales. A strong UAE CV bullet opens with an action verb, quantifies the result in AED, percentages or scale, and anchors real UAE context such as DIFC, ADNOC or DOH. All examples are illustrative patterns, free to copy and adapt.",
};

// Illustrative examples — written to demonstrate the pattern. NOT client data;
// the page says so explicitly (honesty guardrail).
const sectors = [
  {
    name: "Banking & Finance (DIFC)",
    role: "Relationship Manager",
    weak: "Responsible for handling client accounts and daily banking operations.",
    strong:
      "Managed 40+ high-net-worth portfolios worth AED 180M at a DIFC-regulated bank, cutting client churn 15% by introducing quarterly portfolio reviews.",
    why: "Portfolio count, AED scale, the DIFC regulatory context and a % outcome — four concrete signals in one line.",
  },
  {
    name: "Executive & Leadership",
    role: "General Manager",
    weak: "Led the company's growth strategy and managed several departments.",
    strong:
      "Directed a 120-person operation across three emirates, growing annual revenue from AED 45M to AED 68M in two years while lifting EBITDA margin four points.",
    why: "Span of control, geographic scope, and hard financial movement — the three things boards and search firms scan for.",
  },
  {
    name: "Technology & IT",
    role: "Full-Stack Developer",
    weak: "Worked on the company website and fixed bugs.",
    strong:
      "Rebuilt the e-commerce checkout in Next.js for a Dubai retailer, cutting page-load time 38% and cart abandonment 12% across 250K monthly sessions.",
    why: "Names the stack, quantifies performance and business impact, and shows the traffic scale you operated at.",
  },
  {
    name: "Healthcare",
    role: "ER Staff Nurse",
    weak: "Provided patient care and assisted doctors in the department.",
    strong:
      "Triaged 60+ patients per shift in a 400-bed Abu Dhabi hospital ER, maintaining DOH documentation compliance and cutting average wait time 22%.",
    why: "Patient volume, facility scale, the UAE regulator (DOH) and a measurable service outcome.",
  },
  {
    name: "Oil & Gas",
    role: "Maintenance Planner",
    weak: "Involved in maintenance activities at the plant.",
    strong:
      "Planned shutdown maintenance for three gas-processing trains on a national oil company's contracted site, delivering the turnaround four days early with zero LTI.",
    why: "Scope (three trains), client context (said without naming the client here), schedule performance and the safety metric the industry actually uses (LTI).",
  },
  {
    name: "Sales & Retail",
    role: "Senior Sales Consultant",
    weak: "Achieved sales targets and helped customers in the store.",
    strong:
      "Ranked first of 14 consultants at a Mall of the Emirates electronics store, averaging AED 620K monthly sales at 112% of target through bilingual (English/Arabic) upselling.",
    why: "Rank against peers, a named venue, AED volume, % of target — and bilingual selling, a genuine UAE differentiator.",
  },
];

const faqs = [
  {
    q: "What makes a CV bullet strong for UAE employers?",
    a: "Four things: it opens with an action verb, it quantifies the outcome (AED figures, percentages, volumes), it shows the scale you operated at (team size, portfolio value, patient volume), and it anchors UAE context — an emirate, a regulator like DOH or a client context like DIFC or ADNOC — where that's genuinely true of your experience.",
  },
  {
    q: "Should I put AED figures on my CV?",
    a: "Yes, where you can back them up. UAE recruiters read AED figures fluently, and a revenue, portfolio or savings number is the fastest way to show weight. Convert home-market currencies to AED for UAE applications, and round honestly — 'AED 2.3M' reads better than a suspiciously exact number.",
  },
  {
    q: "What if I don't have exact numbers for my achievements?",
    a: "Use honest approximations and ranges you could defend in an interview — '60+ patients per shift', 'a team of around 12', 'roughly 20% faster'. Never invent a figure: a fabricated metric collapses in the first competency question. If a result genuinely can't be quantified, show scale or frequency instead.",
  },
  {
    q: "Are these examples from real CVs?",
    a: "No — every example on this page is illustrative, written to demonstrate the pattern. They are not taken from client CVs or real people. Copy the structure, then replace every fact with your own true numbers and context.",
  },
];

const faqSchema = faqPageSchema([{ q: aiAnswer.q, a: aiAnswer.a }, ...faqs]);

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to rewrite a weak CV bullet for UAE jobs",
  description:
    "Turn a vague duty statement into a quantified, UAE-anchored achievement bullet recruiters and ATS reward.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Open with an action verb",
      text: "Replace 'responsible for' and 'involved in' with what you actually did: managed, rebuilt, triaged, planned, directed.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Show your scale",
      text: "Add the size of what you handled — team headcount, portfolio value, patient volume, monthly sessions.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Quantify the outcome",
      text: "State the result in AED, percentages or time saved — using only numbers you can defend in an interview.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Anchor honest UAE context",
      text: "Name the emirate, regulator or client context (DIFC, DOH, ADNOC) where it's genuinely part of your experience.",
    },
  ],
};

export default function CvExamplesUaePage() {
  return (
    <>
      <JsonLd data={howToSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero — warm-paper skin (Part 3 reskin) */}
      <section className="relative overflow-hidden bg-paper py-16 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 55% at 76% 32%, rgba(14, 124, 74, 0.08) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            <ScanSearch size={13} /> Six sectors · Free to copy
          </p>
          <h1 className="mt-5 text-balance font-display text-[clamp(36px,4vw,56px)] font-bold leading-[1.08] tracking-tight-2 text-ink">
            UAE CV Examples:
            <br />
            <span className="text-accent">Weak vs Strong, by Sector</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            The same bullet, before and after — with the AED figures, scale and
            UAE context that make recruiters stop scrolling.
          </p>
        </div>
      </section>

      {/* Branded quick answer (schema folded into faqSchema) */}
      <AiAnswer
        question={aiAnswer.q}
        lead={aiAnswer.lead}
        answer={aiAnswer.a}
        emitSchema={false}
        className="bg-paper py-12 md:py-14"
      />

      {/* Sector examples — SSR, crawlable */}
      <section className="bg-paper pb-16 md:pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
            All examples are illustrative, written to demonstrate the pattern —
            they are not client CVs or real people. Copy the structure; replace
            every fact with your own.
          </p>

          <div className="mt-10 space-y-10">
            {sectors.map((s) => (
              <article key={s.name}>
                <h2 className="font-display text-2xl font-bold tracking-[-0.015em] text-ink">
                  {s.name}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Example role: {s.role}
                </p>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border-2 border-red-100 bg-red-50/60 p-6">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-red-700">
                      <X size={14} strokeWidth={2.5} /> Weak — a duty, not an
                      achievement
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                      &ldquo;{s.weak}&rdquo;
                    </p>
                  </div>
                  <div className="rounded-2xl border-2 border-emerald-100 bg-emerald-50/60 p-6">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
                      <Check size={14} strokeWidth={2.5} /> Strong — quantified
                      &amp; UAE-anchored
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink">
                      &ldquo;{s.strong}&rdquo;
                    </p>
                    <CopyLineButton text={s.strong} />
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <strong className="text-ink">Why it works:</strong>{" "}
                  {s.why}
                </p>
              </article>
            ))}
          </div>

          {/* Mid-page, after the six rewrites (6A): build and check at the
              same weight. The two cards at the foot of the page stay. */}
          <BuildOrCheck
            idPrefix="cv_examples_mid"
            heading="Write yours, or check the CV you have."
          />
        </div>
      </section>

      {/* Role pages (2026-11 pilot): one page per job title, each with its own
          bullets, UAE Essentials and ATS skills. Source: lib/cv-role-examples.ts */}
      <section className="bg-paper pb-16 md:pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-display text-2xl font-bold tracking-[-0.015em] text-ink">
            CV examples by job title
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
            Ten roles with their own bullet rewrites, the UAE Essentials that
            matter for the job, and the skills an ATS matches.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {ROLE_EXAMPLES.map((r) => (
              <li key={r.slug}>
                <Link
                  href={rolePath(r.slug)}
                  className="group flex items-center justify-between rounded-2xl bg-paper-2 px-5 py-4 shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:shadow-float-hover"
                >
                  <span>
                    <span className="block font-display font-bold text-ink">
                      {r.role} CV example
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">
                      {r.sector}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-accent transition group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ — SSR */}
      <section className="bg-paper-2 py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2
            className="font-display font-bold text-ink text-[36px] md:text-[48px] leading-[1.05] tracking-tight-2"
          >
            Writing UAE CV bullets — questions, answered
          </h2>
          <dl className="mt-8 space-y-4">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl bg-sheet p-6 shadow-float"
              >
                <dt className="font-display text-base font-bold text-ink">
                  {item.q}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ProBand id="examples" />

      {/* Sector guides — the long-form counterparts to the bullets above
          (hospitality and nursing are the two sector CV guides; the summary
          post pairs with the bullet rewrites). */}
      <ReadNext
        eyebrow="Sector guides"
        title="Writing for a specific UAE sector? Start here."
        slugs={[
          "hospitality-cv-uae",
          "nursing-cv-uae",
          "professional-summary-examples-uae-cv",
        ]}
      />

      {/* Internal links */}
      <section className="bg-paper py-14 md:py-16">
        <div className="mx-auto grid max-w-3xl gap-4 px-6 sm:grid-cols-2">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 rounded-2xl bg-paper-2 p-6 shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:shadow-float-hover"
            data-event="cta_click"
            data-cta-id="cv_examples_related_build_cv"
            data-cta-location="related_tools"
          >
            <FileCheck2 className="mt-0.5 shrink-0 text-accent" size={22} />
            <span>
              <span className="flex items-center gap-1 font-display font-bold text-ink">
                Put these into a CV{" "}
                <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 block text-sm text-muted">
                Free UAE CV builder with an AI bullet rewriter designed not to
                invent facts — you review every suggestion.
              </span>
            </span>
          </a>
          <Link
            href="/resume-checker"
            className="group flex items-start gap-3 rounded-2xl bg-paper-2 p-6 shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:shadow-float-hover"
          >
            <ScanSearch className="mt-0.5 shrink-0 text-accent" size={22} />
            <span>
              <span className="flex items-center gap-1 font-display font-bold text-ink">
                Check your rewritten CV{" "}
                <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 block text-sm text-muted">
                Free ATS checker — 40+ UAE-tuned checks in about a minute.
              </span>
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
