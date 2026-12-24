import { KOFI_URL, SUPPORT_LABEL, type TipPlace } from "@/lib/support/tip";

/** The one tip link outside /support: words, not a button. Where it may stand: lib/support/tip.ts. */
export const SupportLink = ({ place, className }: { place: TipPlace; className?: string }) => (
  <a
    href={KOFI_URL}
    target="_blank"
    rel="noopener noreferrer"
    data-support-link={place}
    data-event="tip_click"
    data-rail="kofi"
    data-context={place}
    className={className}
  >
    {SUPPORT_LABEL}
    <span className="sr-only"> on Ko-fi (opens in a new tab)</span>
  </a>
);
