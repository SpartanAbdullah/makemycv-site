import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The product is simple enough that "how it works" is one sentence.
 * No decorative step numbers, no three-card walkthrough.
 */
export function HowItWorks() {
  return (
    <section className="bg-paper py-16 md:py-20">
      <Reveal className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-[36px] font-bold leading-[1.05] tracking-tight-2 text-ink md:text-[48px]">
          {/* "CV in the UAE format" (2026-12-20): the page title leads with
              "UAE CV Format" and no heading on the page said it. */}
          Make your CV in the UAE format.
          <br className="hidden md:block" /> Fill in your details, pick a
          template, download.{" "}
          <span className="text-accent md:whitespace-nowrap">About five minutes.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
          No account needed. No credit card. No &ldquo;upgrade to continue&rdquo;
          popup at the last step.
        </p>

        <div className="mt-8">
          <Button
            href="https://app.makemycv.ae"
            size="lg"
            withArrow
            data-event="cta_click"
            data-cta-id="home_how_it_works_build_cv"
            data-cta-location="how_it_works"
          >
            Turn my experience into a CV
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
