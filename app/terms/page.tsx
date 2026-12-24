import Link from "next/link";
import { notFound } from "next/navigation";
import { HelloLink, legalLink, LegalPage, LegalSection } from "@/components/legal/Legal";
import { PRO_FIXES_OPEN, PRO_LAUNCH_START, PRO_OPEN } from "@/lib/config/proState";
import { proTermsDate, sellerFacts } from "@/lib/config/seller";
import { HUMAN_REVIEW_ON } from "@/lib/features";
import { count, launchOffer, PRO_CREDITS_ARE, PRO_NO_PROMISE, PRO_PACKS, PRO_REFUND, PRO_SPEND_LATER, PRO_VALID_MONTHS, proSpends } from "@/lib/pro/content";
import { buildPageMetadata } from "@/lib/seo";

/**
 * The terms of MakeMyCV Pro (22 Dec 2026): prices, the steps of a purchase,
 * what credits are and are not. Numbers come from lib/pro/content.ts; the
 * seller's own facts from lib/config/seller.ts. The page does not exist until
 * packs are on sale. NOT reviewed by a lawyer: the runbook says so.
 */
export const metadata = buildPageMetadata({
  title: "MakeMyCV Pro Terms",
  description: `What a MakeMyCV Pro pack costs, how you pay, what credits buy, how long they last and what happens if something goes wrong. One payment, no subscription.`,
  path: "/terms",
});

// The launch offer has a first and a last day.
export const revalidate = 3600;

export default function TermsPage() {
  if (!PRO_OPEN) notFound();
  const offer = launchOffer(PRO_LAUNCH_START, new Date(), PRO_OPEN);
  const seller = sellerFacts();
  return (
    <LegalPage
      first="MakeMyCV Pro"
      second="Terms"
      updated={proTermsDate()}
      short={[
        "You pay once for a pack of credits. Nothing renews.",
        `Credits last ${PRO_VALID_MONTHS} months from the day you buy them, and only work here.`,
        "The CV builder, templates, downloads and ATS checker are free, with or without credits.",
        "Pro helps you match your CV to a job ad. It cannot promise an interview or a job.",
      ]}
    >
      <LegalSection title="Who you are buying from">
        <p>
          MakeMyCV.ae, operated from Dubai, United Arab Emirates. For a question or a complaint, email <HelloLink />.
        </p>
        {seller.length > 0 && (
          <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[auto_1fr]" data-seller>
            {seller.map((f) => (
              <div key={f.label} className="contents">
                <dt className="font-semibold text-ink">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {HUMAN_REVIEW_ON && (
          <p>
            These terms are for MakeMyCV Pro. The <Link href="/human-cv-review" className={legalLink}>human CV review</Link> is a separate service with its
            own page.
          </p>
        )}
      </LegalSection>

      <LegalSection title="What stays free">
        <p>
          Building your CV, every template, the PDF and Word downloads, the ATS checker and matching your CV to a job ad are free. Running out of credits
          never stops you building or downloading your CV.
        </p>
      </LegalSection>

      <LegalSection title="Packs and prices" id="prices">
        <ul className="space-y-1">
          {PRO_PACKS.map((p) => (
            <li key={p.id}>
              <strong className="text-ink">{p.name}</strong>: {count(p.credits)} credits for AED {p.aed}
            </li>
          ))}
        </ul>
        {offer && <p>{offer}</p>}
        <p>
          The credits page shows the exact price before you pay, and that is the full amount we charge. If you pay with PayPal it is charged in US dollars,
          and the button shows that amount. Your bank may add its own fee for a payment in another currency.
        </p>
      </LegalSection>

      <LegalSection title="What credits buy">
        <ul className="space-y-1">
          {proSpends(PRO_FIXES_OPEN).now.map((x) => (
            <li key={x.id}>
              <strong className="text-ink">{x.label}</strong>: {count(x.credits)} credits. {x.detail}
            </li>
          ))}
          {proSpends(PRO_FIXES_OPEN).later.map((x) => (
            <li key={x.id}>
              <strong className="text-ink">{x.label}</strong>: {PRO_SPEND_LATER.toLowerCase()}, not on sale yet. {x.detail}
            </li>
          ))}
        </ul>
        <p>
          The price in credits is shown before you spend them. Your first tailored CV is free: one for each internet connection, with or
          without an account. If something you paid for fails to generate, its credits go back to your balance by themselves.
        </p>
      </LegalSection>

      <LegalSection title="How buying works">
        <ol className="list-decimal space-y-1 pl-5">
          <li>Sign in with your email address and a 6-digit code. Credits belong to that account.</li>
          <li>Choose a pack and press its pay button.</li>
          <li>Pay on the payment provider&apos;s own page (Ziina or PayPal). We never see your card details.</li>
          <li>We ask the provider whether the payment is complete, then add the credits. This usually happens while you wait.</li>
        </ol>
        <p>
          If you paid and see no credits, open or reload the credits page: it checks your payment by itself. Please do not pay a second time. We also check
          every open payment once a day. Need a receipt or an invoice? Email us and we will send one.
        </p>
      </LegalSection>

      <LegalSection title="What credits are">
        <p>{PRO_CREDITS_ARE}</p>
        <p>
          Credits are valid for {PRO_VALID_MONTHS} months from the day you buy them. The ones that expire first are used first. After that day they can no longer be used.
          If prices or the cost of an action change later, that does not shorten the life of credits you already have.
        </p>
      </LegalSection>

      <LegalSection title="Refunds">
        <p>
          You can change your mind: the full price back in the first {PRO_REFUND.fullDays} days if no credit of the pack is used, and the unused share up to
          day {PRO_REFUND.lastDay}. The <Link href="/refunds" className={legalLink}>refund rules</Link> have the details and how to ask.
        </p>
      </LegalSection>

      <LegalSection title="What Pro does, and what it does not">
        <p>
          Pro uses AI to reword what your own CV already says. It is built not to add a figure, tool, licence or employer that is not on your CV, but AI can
          make mistakes. You see each change and keep or skip it. Please read every CV, letter and message before you send it: you are responsible for what
          it says about you.
        </p>
        <p>{PRO_NO_PROMISE} Employers decide.</p>
      </LegalSection>

      <LegalSection title="Fair use">
        <p>
          Pro is for your own job applications. Please do not resell it, share an account, or use a program to send requests. If we find misuse or a payment
          that was not authorised, we may pause the account and will write to you about it.
        </p>
      </LegalSection>

      <LegalSection title="Your data">
        <p>
          The <Link href="/privacy#pro" className={legalLink}>privacy policy</Link> says what we store when you buy a pack and what is sent to our AI
          service when you tailor a CV.
        </p>
      </LegalSection>

      <LegalSection title="Law and changes">
        <p>
          UAE law applies, and nothing here takes away a right it gives you as a consumer. If these terms change, the date at the top changes too. A change
          does not take away anything you have already paid for.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
