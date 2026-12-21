import Link from "next/link";
import { FileText, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The home page's way in to the application pack (2026-12-07, owner's yes).
 *
 * The pack lives on the app's /jd-match: paste a job ad, see the match, then
 * "Tailor my CV" proposes rewrites of the person's own wording, and the done
 * card leads to the cover letter and the recruiter message. Until this
 * section the only ways in were the row after a download and JD Match
 * itself, and nobody had prepared a pack from the first 50 downloads.
 *
 * Rules this copy has to keep (the app's CLAUDE.md has the reasons):
 *   - PRICE (changed 2026-12-22, HELD: this version is released ONLY in the
 *     same release that switches Karak Credits on in the app, never before).
 *     Until then tailoring is free and this section named no price. With
 *     Karak Credits on, the first tailoring is free and later ones use
 *     credits, so the section says so, and says what stays free. The one
 *     figure here, "from AED 29", is the Starter pack in the app's
 *     lib/credits/pricing.ts: this site cannot read that file, so the two
 *     are changed together by hand. No launch offer is named here: it is a
 *     dated offer the app shows from its own config, and a date typed on
 *     this page would go stale. No crossed-out price, no "was", no "Pro".
 *   - Every sentence describes what the app does today. "Never adds a
 *     figure, tool, licence or employer" is the app's lib/tailor/guards.ts;
 *     "keep or skip each one" is the plan card. If the pack is switched off
 *     (NEXT_PUBLIC_APPLICATION_PACK in the app), remove this section from
 *     app/page.tsx in the same release.
 *   - The last line is the disclosure. Tailoring is the widest thing the app
 *     sends to a server, and this page says "Your CV stays on your device"
 *     three times, so the section says what is sent and links the policy.
 *     Keep it in step with the app's lib/tailor/disclosure.ts.
 *
 * The button goes straight to the app: a visitor with no CV in the browser
 * is told there to build or import one first, with both buttons.
 */
const parts = [
  { icon: FileText, label: "Your CV, reworded for the ad" },
  { icon: Mail, label: "A cover letter for the same job" },
  { icon: MessageSquare, label: "A short message to the recruiter" },
];

export function ApplyToJob() {
  return (
    <section className="bg-paper pb-16 md:pb-24">
      <Reveal className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl bg-sheet p-8 shadow-float md:p-12">
          <div className="grid gap-8 md:grid-cols-5 md:gap-12">
            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                When you apply
              </p>
              <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.1] tracking-tight-2 text-ink md:text-[36px]">
                Applying to a specific job? Tailor your CV to the ad.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-2">
                Paste the job ad and MakeMyCV rewords your CV to match it. It
                works only from what your CV already says: it never adds a
                figure, tool, licence or employer. You see each change before
                and after, and keep or skip each one.
              </p>
              <p
                className="mt-3 text-[15px] leading-relaxed text-ink-2"
                data-price-line
              >
                Building your CV, the ATS check and every download are free.
                Your first tailored CV is free too. After that, tailoring uses
                Karak Credits: an optional pack you buy once, from AED 29,
                with no subscription.
              </p>

              <div className="mt-7">
                <Button
                  href="https://app.makemycv.ae/jd-match"
                  size="md"
                  withArrow
                  className="whitespace-normal text-center"
                  data-event="cta_click"
                  data-cta-id="home_pack_tailor_cv"
                  data-cta-location="apply_to_job"
                >
                  Tailor my CV to a job ad
                </Button>
              </div>
            </div>

            <ul className="flex flex-col justify-center gap-4 md:col-span-2">
              {parts.map((part) => (
                <li
                  key={part.label}
                  className="flex items-center gap-3 text-[15px] font-medium text-ink"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper-2 text-accent">
                    <part.icon size={18} aria-hidden="true" />
                  </span>
                  {part.label}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 border-t border-line pt-5 text-[13px] leading-relaxed text-muted">
            You need a CV in the builder first. Tailoring sends your
            headline, summary, job history, skills, certifications, visa
            status and availability, plus the job ad, to our AI service. Your
            name, contact details and photo are not sent, and we keep none of
            it. The{" "}
            <Link
              href="/privacy"
              className="underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
            >
              privacy page
            </Link>{" "}
            lists exactly what is sent.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
