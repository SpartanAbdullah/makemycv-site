import Link from "next/link";
import { inlineCtaTarget } from "@/lib/inline-cta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ArrowRight,
  Banknote,
  ScanSearch,
  Timer,
  CalendarDays,
  FileSearch,
  FileSignature,
  FileText,
  Highlighter,
  Mail,
  BarChart3,
  type LucideIcon,
} from "lucide-react";
import { FREE_TOOLS, type FreeToolEntry } from "@/lib/tools";

/**
 * E3/B2 — compact internal-linking strip: the free UAE career tools,
 * cross-linked from the money pages so authority flows checker ⇄ JD match ⇄
 * calculators ⇄ examples (the JobXDubai single-domain compounding model).
 * Server component, SSR links. Pass `currentPath` so a page never links to
 * itself — /resume-checker promotes JD Match and vice-versa (B2: two focused
 * URLs, tightly hub-linked, instead of surrendering one to a canonical).
 */
/* The list itself is lib/tools.ts, shared with the footer so the two can
   never show different tools again (6A, 2026-12-20). Only the icons live
   here. */
const ICONS: Record<FreeToolEntry["id"], LucideIcon> = {
  cv_maker_dubai: FileText,
  checker: FileSearch,
  jd_match: Highlighter,
  cover_letter: Mail,
  examples: ScanSearch,
  study: BarChart3,
  gratuity: Banknote,
  notice: Timer,
  leave: CalendarDays,
  resignation: FileSignature,
};

const tools = FREE_TOOLS.map((t) => ({ ...t, icon: ICONS[t.id] }));

/**
 * `ctaIdPrefix` opts a page into `cta_click` tracking on the cards (the
 * data-* convention of lib/inline-cta.ts, read by the [data-event] dispatcher
 * in app/layout.tsx). Ids are `<prefix>_tools_<target>`, the target derived
 * from the href by inlineCtaTarget(), so they stay stable and snake_case;
 * cards that are not a product surface (e.g. /cv-examples-uae) stay untracked.
 * Without the prop nothing is emitted, so pages that never opted in are
 * unchanged.
 */
export function CareerToolLinks({
  currentPath,
  ctaIdPrefix,
}: {
  currentPath?: string;
  ctaIdPrefix?: string;
}) {
  const visible = tools.filter((t) => t.href !== currentPath);
  const ctaAttrs = (href: string) => {
    const target = ctaIdPrefix ? inlineCtaTarget(href) : null;
    return target
      ? {
          "data-event": "cta_click",
          "data-cta-id": `${ctaIdPrefix}_tools_${target}`,
          "data-cta-location": "free_tools",
        }
      : {};
  };
  // Nine cards on a tool page (3/3/3 at lg); the home page shows all ten,
  // where four columns give 4/4/2.
  const lgCols = visible.length >= 10 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <section id="free-tools" className="scroll-mt-24 bg-paper-2 py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          align="left"
          eyebrow="Free tools"
          title="More free UAE career tools from MakeMyCV."
        />
        <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${lgCols}`}>
          {visible.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              {...ctaAttrs(t.href)}
              className="group flex items-start gap-3 rounded-2xl bg-sheet p-5 shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:shadow-float-hover"
            >
              <t.icon className="mt-0.5 shrink-0 text-accent" size={20} />
              <span>
                <span className="flex items-center gap-1 font-display text-[15px] font-bold text-ink">
                  {t.title}
                  <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                </span>
                <span className="mt-0.5 block text-[13px] text-ink-2">
                  {t.blurb}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
