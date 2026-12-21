import { Lock, Highlighter, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";

/**
 * JdMatchFinalCTA — closes the JD Match page. Since 6B the CTA lands on the
 * app's JD Match screen: with a CV in the browser that is the box where the
 * job is pasted; without one it says to build or import a CV first.
 */
export function JdMatchFinalCTA() {
  return (
    <section className="relative overflow-hidden bg-accent-deep text-white">
      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <h2 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight-2 text-white md:text-5xl">
          See how your CV matches your next UAE job.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/75 md:text-xl">
          Build or import your CV, paste the job description, and read exactly
          where you stand — green for covered, amber for the gaps. Free.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            // The JD Match screen in the app, not the builder's first step (6B):
            // with a CV in the browser it opens on the box where the job is pasted.
            href="https://app.makemycv.ae/jd-match"
            size="lg"
            withArrow
            data-event="cta_click"
            data-cta-id="jd_match_final_build_cv"
            data-cta-location="final"
          >
            Build &amp; match my CV — Free
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/75">
          <span className="inline-flex items-center gap-1.5">
            <Highlighter size={14} className="text-gold-light" />
            Green/amber heatmap on the real job ad
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock size={14} className="text-gold-light" />
            Your CV stays in your browser
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-gold-light" />
            UAE-optimised
          </span>
        </div>
      </div>
    </section>
  );
}
