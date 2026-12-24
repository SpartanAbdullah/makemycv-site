import Link from "next/link";
import { FileCheck2, ScanSearch } from "lucide-react";
import { APP_URL } from "@/lib/seo";
import { ctaAttrs, freeToolCtaAttrs, type FreeTool } from "@/lib/inline-cta";

/**
 * Build a CV, or check the one you have: two offers at the same weight (6A,
 * 2026-12-20).
 *
 * The free tools and the reading pages each made one offer, the builder, with
 * the checker a text link or absent. In the audit window 354 sessions landed
 * on the free tools and none exported. Someone who already has a CV has no
 * use for "build": the checker is their way in. So the two sit side by side
 * as the same button, same size, same colour, and neither is the default.
 *
 * `BuildOrCheckButtons` is the pair; `BuildOrCheck` is the pair in a card
 * with a line above it, for the middle of a long page. The words are fixed
 * here so every page says the same thing. Both are free and neither needs a
 * sign-up (the builder's and the checker's own pages say so); nothing else is
 * claimed.
 *
 * Tracking uses what exists: `cta_click` with `<idPrefix>_build_cv` /
 * `<idPrefix>_check_cv`, and on a free tool `free_tool_cta_click` with
 * `cta: build | check` as well (lib/inline-cta.ts). No new event or key.
 */

const BUTTON =
  "inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-white shadow-cta transition-all duration-200 hover:-translate-y-px hover:shadow-cta-hover hover:brightness-[1.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 max-[359px]:gap-1.5 max-[359px]:px-3";

export function BuildOrCheckButtons({
  idPrefix,
  location,
  tool,
}: {
  /** `<idPrefix>_build_cv` and `<idPrefix>_check_cv` are the two cta ids. */
  idPrefix: string;
  location: string;
  /** On one of the four free tools: also sent as `free_tool_cta_click`. */
  tool?: FreeTool;
}) {
  const attrs = (cta: "build" | "check") => {
    const click = { id: `${idPrefix}_${cta}_cv`, location };
    return tool ? freeToolCtaAttrs(tool, cta, click) : ctaAttrs(click.id, click.location);
  };
  return (
    <div className="flex flex-col gap-3 sm:flex-row" data-build-or-check>
      <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={BUTTON} {...attrs("build")}>
        <FileCheck2 size={17} aria-hidden="true" /> Build my UAE CV — free
      </a>
      <Link href="/resume-checker" className={BUTTON} {...attrs("check")}>
        <ScanSearch size={17} aria-hidden="true" /> See what ATS sees
      </Link>
    </div>
  );
}

export function BuildOrCheck({
  idPrefix = "blog_mid",
  location = "mid_content",
  heading = "Build a CV, or check the one you have.",
  body = "Both are free and need no sign-up.",
}: {
  idPrefix?: string;
  location?: string;
  heading?: string;
  body?: string;
}) {
  return (
    <aside
      aria-label="Build or check your CV"
      className="not-prose my-10 rounded-2xl border border-accent/20 bg-accent-soft p-6 md:p-7"
    >
      <p className="font-display text-xl font-bold text-ink">{heading}</p>
      <p className="mb-5 mt-1.5 text-[15px] leading-relaxed text-ink-2">{body}</p>
      <BuildOrCheckButtons idPrefix={idPrefix} location={location} />
    </aside>
  );
}
