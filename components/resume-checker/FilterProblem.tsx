import { Layers, MapPin, ScanLine } from "lucide-react";

// Reworded 2026-12-08 to match the home page's cards (components/home/
// ProblemSolution.tsx, owner-approved 2026-11): no absolutes about what an
// ATS or a recruiter does, no "7-second" figure (a US eye-tracking study,
// see CLAUDE.md), and nationality is not presented as a missing field (the
// checker does not check it and the builder leaves it to the candidate).
// The closing line says the checker catches all three, so each card names
// only things the checker does look at.
const modes = [
  {
    icon: Layers,
    title: "An ATS can misread fancy layouts",
    body:
      "Two-column templates, text boxes and embedded tables can read as scrambled text to an ATS. When that happens, your experience may not come up when a recruiter searches.",
  },
  {
    icon: MapPin,
    title: "Missing UAE details make a CV look generic",
    body:
      "A CV built on a US or UK template leaves out what UAE recruiters look for first: your visa status, your notice period and where you are based. When those are missing, a recruiter has to ask before they can shortlist you.",
  },
  {
    icon: ScanLine,
    title: "Walls of text lose the first skim",
    body:
      "Recruiters skim a CV before they read it. Unquantified bullets, passive verbs and three-line paragraphs hide your impact, and the strongest parts of your experience may never be read.",
  },
];

export function FilterProblem() {
  return (
    <section className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            The hiring reality
          </p>
          <h2 className="mt-4 font-display text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-ink md:text-[48px]">
            Why a CV can be filtered out before a person reads it.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Many large UAE employers run applications through an applicant
            tracking system first, so your CV may be software-filtered before a
            recruiter opens it — and three common issues can cost qualified
            candidates an interview.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-[28px] bg-paper-2 shadow-float">
          <ol className="divide-y divide-line">
            {modes.map((m, i) => (
              <li key={m.title} className="grid gap-5 p-8 md:grid-cols-[auto_auto_1fr] md:items-start md:gap-7 md:p-10">
                <span className="text-xs font-semibold text-muted md:pt-1">
                  0{i + 1}
                </span>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <m.icon size={20} strokeWidth={2.25} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-ink md:text-2xl">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted md:text-base">
                    {m.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-10 text-lg text-ink-2">
          Our checker catches all three in about a minute.{" "}
          <a
            href="https://app.makemycv.ae/resume-checker"
            className="font-semibold text-accent underline-offset-4 hover:underline"
            data-event="cta_click"
            data-cta-id="checker_problem_check_cv"
            data-cta-location="problem"
          >
            See what we&apos;d find in yours &rarr;
          </a>
        </p>
      </div>
    </section>
  );
}
