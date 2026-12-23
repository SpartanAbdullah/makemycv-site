import type { ReactNode } from "react";

/** The shell and the sections of the privacy, terms and refund pages. */
export function LegalSection({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section className="mt-10" id={id}>
      <h2 className="font-display text-2xl font-bold tracking-tight-2 text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-2">{children}</div>
    </section>
  );
}

export function LegalPage({ first, second, updated, short, children }: { first: string; second: string; updated: string; short: string[]; children: ReactNode }) {
  return (
    <>
      <section className="relative overflow-hidden bg-paper py-16 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 50% 55% at 76% 32%, rgba(14, 124, 74, 0.08) 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <h1 className="font-display text-[clamp(36px,4vw,56px)] font-bold leading-[1.1] tracking-tight-2 text-ink">
            {first} <span className="text-accent">{second}</span>
          </h1>
          <p className="mt-4 text-lg text-muted">Plain English, no legal maze. Last updated {updated}.</p>
        </div>
      </section>
      <section className="bg-paper py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl border border-line bg-paper-2 p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">The short version</p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-2">
              {short.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          {children}
        </div>
      </section>
    </>
  );
}

export const legalLink = "font-semibold text-accent underline underline-offset-2";
export const HelloLink = () => (
  <a href="mailto:hello@makemycv.ae" className={legalLink}>
    hello@makemycv.ae
  </a>
);
