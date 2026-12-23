import Link from "next/link";
import { CookieSettingsLink } from "@/components/consent/CookieSettingsLink";
import { LegalSection as Section } from "@/components/legal/Legal";
import { PRO_OPEN } from "@/lib/config/proState";
import { proTermsDate } from "@/lib/config/seller";
import { HUMAN_REVIEW_ON } from "@/lib/features";
import { PRO_REFUND, PRO_RETENTION } from "@/lib/pro/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How MakeMyCV.ae handles your data: CVs stay in your browser, ATS reports auto-delete after 24 hours, and we never sell your information.",
  path: "/privacy",
});

/**
 * Every claim on this page was verified against the actual code paths on
 * 2026-08-02 (makemycv-app api routes + this repo). If a data flow changes —
 * a new API route, a new analytics tag, a new form — update this page in the
 * same PR. A privacy policy that drifts from the code is worse than none.
 *
 * Verified facts this page states:
 * - Builder persistence is browser localStorage only; no account is needed
 *   and there is no server copy of the working CV.
 * - Accounts (app routes /api/account/*, 2026-12, behind the app's
 *   NEXT_PUBLIC_PRO_ACCOUNTS) are optional. Stored in Supabase (EU): email,
 *   sign-in time, notice version, and saved applications (the tailored CV
 *   without the photo, the pasted ad, a title; latest 30,
 *   ACCOUNT_LIMITS.applications). Sign-in is a 6-digit code by Resend, 10
 *   minutes, stored as a hash; the session cookie is mmcv_session (HttpOnly,
 *   90 days). "Delete account" removes every row. An account with no sign-in
 *   for 24 months is deleted (ACCOUNT_LIMITS.unusedDays = 730 in the app's
 *   lib/account/shared.ts). This site cannot see the app's switch: if
 *   accounts are switched off for good, the section below goes too.
 * - AI features (ai-improve, jd-match, rewrite-bullet) call Anthropic's API
 *   server-side; request bodies are not logged or stored.
 * - CV tailoring on JD Match (app route /api/tailor, 2026-12-05) sends the
 *   excerpt built in the app's lib/tailor/payload.ts: headline, summary, up
 *   to 8 roles (title, employer, dates, bullets), skill names, certification
 *   names, visa status and availability, plus the pasted job ad. No name,
 *   contact details, photo, education or languages. Not logged or stored.
 *   If that excerpt widens, the paragraph below changes in the same release.
 * - "Describe yourself in your own words" in the builder (app route
 *   /api/describe, 2026-12-08, behind the app's NEXT_PUBLIC_DESCRIBE_CV)
 *   sends the text the person types, and nothing from their CV. Email
 *   addresses, phone numbers and links are removed in the browser
 *   (stripContact in the app's lib/describe/shared.ts) and again on the
 *   server before the model sees it.
 *   Not logged or stored; the draft reaches browser storage only when the
 *   person confirms it on the review screen. This site cannot see the app's
 *   switch: if the feature is switched off for good, its paragraph goes too.
 * - ATS checker reports ARE stored server-side: Vercel KV, random id,
 *   24h TTL (lib/resumeChecker/storage.ts — TTL_SECONDS = 86400).
 * - Rate limiting keys on client IP in Vercel KV. TRANSIENT as of 2026-08-02:
 *   the limiters previously ran with `analytics: true`, which wrote client IPs
 *   into KV permanently with no TTL (audit A-W3-001) and made the "held
 *   briefly" wording below false. That flag is now off in all eight limiters.
 * - Contact form posts to Formspree (form id mqeykryy).
 * - Analytics: GA4 via GTM + Vercel Analytics on this site; Vercel Analytics
 *   added to app.makemycv.ae on 2026-08-02. Speed Insights removed from both
 *   on 2026-11-07.
 * - Session recordings: Microsoft Clarity on BOTH repos (2026-12-11,
 *   lib/clarity.ts, switched on by NEXT_PUBLIC_CLARITY_ID). Strict masking
 *   in the project AND data-clarity-mask on <body>; loaded only with
 *   analytics consent (EU/UK/CH: after Accept); never on an ATS report page
 *   or an address with an id in it; cookies _clck (1 year) and _clsk (1 day)
 *   are set whenever Clarity runs: after Accept in the EU/UK/CH, and from the
 *   first page elsewhere (seen on production, 20 Dec 2026: _clck on
 *   .makemycv.ae before any choice from a UAE address; opting out removed
 *   it). The paragraph said "with your consent" until then, which was only
 *   true of the EU/UK/CH. Ad consent always denied. If any of those change,
 *   the Clarity paragraph under "Analytics & cookies" becomes false. The
 *   site cannot see whether the app has Clarity on: remove the variable in
 *   both projects, and this paragraph, in one release.
 * - Error monitoring: Sentry on BOTH repos as of 2026-08-02, EU region
 *   (ingest host *.ingest.de.sentry.io). Configured with sendDefaultPii:false,
 *   request bodies stripped in beforeSend, and session replay hard-disabled
 *   (replaysSessionSampleRate / replaysOnErrorSampleRate both 0). If any of
 *   those change, the "Error monitoring" section below becomes false.
 * - AI cost log (app lib/server/aiUsage.ts, table ai_usage in Supabase EU,
 *   live since 2026-12-11): one row per request to the AI provider with the
 *   feature's label, the model, token counts, outcome, a duration band and an
 *   estimated cost. No text, no IP address, no user/session/request id. Rows
 *   older than 12 months are deleted by the app. A new column there changes
 *   the paragraph under "AI features".
 * - Cover letter from a typed summary (app lib/coverLetter/standalone.ts,
 *   6C, HELD draft app PR #99): with no CV in the browser the letter is
 *   written from a first name, a job title and a summary typed on the page.
 *   stripContact removes email addresses, phone numbers and links in the
 *   browser before sending. Same route, not logged or stored. The sentence
 *   below ships with that release, not before.
 * - MakeMyCV Pro (22 Dec 2026): everything drawn on PRO_OPEN is true only
 *   once packs are on sale, and is not on the page before. Stored in Supabase
 *   (EU) by the app: pro_credit_ledger (credits in and out, by kind),
 *   pro_payments (pack, credits, amount, currency, dates, status, provider,
 *   the provider's reference; no card or payer details),
 *   pro_application_tracking (status, company, match score before and after),
 *   pro_credit_marks and a keyed hash of the address for the free tailoring.
 *   After an account is deleted a payment row stays 5 years with no link to
 *   the person; a checkout still open at that moment stays up to 30 days.
 *   The menu of this site asks the app (GET /api/member, with the mmcv_session
 *   cookie) whether the person has bought a pack: one word and one number,
 *   held in the page's memory only.
 *   The numbers come from PRO_RETENTION, which the app's tests compare with
 *   lib/credits/policy.ts. The 5 years are the owner's decision; an
 *   accountant has not confirmed them.
 * - Tips: Ko-fi → PayPal, external checkout only.
 */

const LAST_UPDATED = PRO_OPEN ? proTermsDate() : "21 December 2026";

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper py-16 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 55% at 76% 32%, rgba(14, 124, 74, 0.08) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <h1 className="font-display text-[clamp(36px,4vw,56px)] font-bold leading-[1.1] tracking-tight-2 text-ink">
            Privacy <span className="text-accent">Policy</span>
          </h1>
          <p className="mt-4 text-lg text-muted">
            Plain English, no legal maze. Last updated {LAST_UPDATED}.
          </p>
        </div>
      </section>

      <section className="bg-paper py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-6">
          {/* The short version — mirrors the AiAnswer pattern: lead with the
              answer, details below. */}
          <div className="rounded-2xl border border-line bg-paper-2 p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              The short version
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-2">
              <li>
                The CV you build lives in your browser, not on our servers. An
                account is optional, and it keeps{" "}
                {PRO_OPEN ? "the applications you choose to save and any credits you buy." : "only the applications you choose to save."}
              </li>
              <li>
                AI features send only the text you ask us to work on, return the
                result, and don&apos;t keep your text.
              </li>
              <li>
                ATS checker reports are stored under a random link for 24 hours,
                then deleted automatically.
              </li>
              <li>
                Analytics cookies are off until you accept them if you are in
                the EU or UK; elsewhere they are on with a one-tap opt-out.
              </li>
              <li>
                Session recordings (Microsoft Clarity) follow the same choice,
                hide all text on the page, and are never made on an ATS report.
              </li>
              <li>
                Ratings and the reasons you tap are anonymous; a line you type
                is shown only if you tick the box. Email tips need a confirmed
                sign-up and leave with one click.
              </li>
              {PRO_OPEN && (
                <li>
                  If you buy a MakeMyCV Pro pack, we store the purchase and what
                  you spend credits on, never your card details.
                </li>
              )}
              <li>
                We never sell your data, and we never see your card details.
              </li>
            </ul>
          </div>

          <Section title="Who we are">
            <p>
              MakeMyCV.ae is a free, ATS-friendly CV builder made in Dubai for
              job seekers applying in the UAE and the wider GCC. It is operated
              from Dubai, United Arab Emirates. This policy covers the website
              at www.makemycv.ae and the builder at app.makemycv.ae. Questions,
              or want something deleted? Email{" "}
              <a
                href="mailto:hello@makemycv.ae"
                className="font-semibold text-accent underline underline-offset-2"
              >
                hello@makemycv.ae
              </a>
              .
            </p>
            {HUMAN_REVIEW_ON && (
              <p>
                Paid CV review has its own notice at{" "}
                <a
                  href="/human-cv-review"
                  className="font-semibold text-accent underline underline-offset-2"
                >
                  /human-cv-review
                </a>
                .
              </p>
            )}
          </Section>

          <Section title="Your CV in the builder">
            <p>
              The builder runs in your browser. What you type is saved to your
              own device (browser local storage) so your draft survives a page
              refresh. You do not need an account to build or download a CV,
              and we do not keep a copy of your working CV on our servers — we
              couldn&apos;t read it if we wanted to. Clearing your browser data
              deletes it.
            </p>
          </Section>

          <Section title="AI features">
            <p>
              When you use an AI feature — the bullet-point rewriter, JD Match,
              the ATS checker, the cover letter writer, the LinkedIn message writer or the CV tailoring tool — the text you submit
              is sent to our server and on to Anthropic (the AI provider behind
              Claude) to generate the result. The cover letter writer sends an
              excerpt of your CV (your first name, headline, summary, your
              latest role, up to twelve skills, and your visa and availability
              lines) together with the job details you type — never your
              surname, contact details or photo. If there is no CV in your
              browser, you can type a short summary of yourself instead: then
              the letter is written from the first name, the job title and the
              summary you type, and email addresses, phone numbers and links
              are removed from that summary in your browser before it is
              sent. The LinkedIn message writer sends a smaller excerpt
              (headline, your latest role with up to two bullets, three
              skills, and your visa and availability lines) with the job or
              recruiter text you paste. The CV tailoring tool on JD Match
              (&quot;Tailor my CV&quot;) sends a larger excerpt, and only when
              you press its button: your headline, summary, job history (job
              titles, employers, dates and bullet points), skills,
              certification names, and your visa and availability lines,
              together with the job ad you paste — never your name, contact
              details or photo. Under Anthropic&apos;s commercial API terms, content sent
              this way is not used to train their models. We do not log or store
              the text you submit to the rewriter, JD Match, the cover letter writer, the LinkedIn message writer or the CV tailoring tool.
            </p>
            <p>
              If you use &quot;Describe yourself in your own words&quot;, the
              text you type is sent to our AI provider to draft your CV. Email
              addresses, phone numbers and links are removed in your browser
              before it is sent. We do not store the text or the draft; the
              draft is saved in your browser only when you add it to your CV.
            </p>
            <p>
              To keep these features free, we rate-limit them by IP address.
              Your IP is held briefly in short-lived storage for that counting
              and is not used to build any profile of you.
            </p>
            <p>
              To know what the AI features cost us, we keep one anonymous
              line for each request to the AI provider: which feature it was,
              which AI model, how much text went in and came out (as a count,
              not the text), whether it worked, roughly how long it took and
              an estimated cost. That line holds none of your text, no IP
              address and nothing that identifies you or your visit, so it
              cannot be linked to you. Each line is deleted after 12 months.
            </p>
          </Section>

          <Section title="ATS checker reports">
            <p>
              The ATS checker stores content server-side for a short time:
              your report (including the parsed CV content it is
              built from) is saved under a random, unguessable ID so the report
              page can load and you can reopen it. It is deleted automatically
              after 24 hours. If you want it gone sooner, email us the report
              link.
            </p>
          </Section>

          <Section title="Accounts and saved applications">
            <p>
              An account is optional. If you sign in on the JD Match page, we
              store your email address, when you signed in, which version of
              the sign-in notice you agreed to, and the applications you save.
              Each saved application is your CV as it was for that job, without
              your photo, the job ad you pasted and the name you gave it. We
              keep your latest 30. They are stored in the European Union so
              that you can open them on any device. The CV you edit in the
              builder is not part of your account and stays in your browser.
            </p>
            <p>
              Signing in uses a 6-digit code that we email to you. There is no
              password. The code works for 10 minutes and we store only a
              scrambled form of it. While you are signed in, your browser holds
              one cookie, <code>mmcv_session</code>, for up to 90 days. It is
              needed to keep you signed in, cannot be read by scripts on the
              page, and is not used for analytics or advertising. Signing out
              removes it.
            </p>
            <p>
              You can delete your account on the same page at any time. That
              removes your email address, your saved applications and your
              sign-ins from our database straight away; copies in our database
              provider&apos;s routine backups are replaced within 30 days. An
              account that has not been signed in to for 24 months is deleted
              in the same way.
              {PRO_OPEN && " If you ever bought a pack, we keep a record of the payment without your name or email address: see the next section."}
            </p>
          </Section>

          {PRO_OPEN && (
            <Section title="MakeMyCV Pro: credits and payments" id="pro">
              <p>
                Buying credits is optional and needs an account. We store a list
                of your credits (what you bought, what kind of thing you spent
                them on, and when they expire) and, for each payment, which pack
                it was, the amount, the dates, whether it succeeded and the
                payment provider&apos;s reference number.
              </p>
              <p>
                If you are signed in, the menu on our website asks our app
                whether you have bought a pack and how many credits you have
                left, so that it can show this to you. The website does not
                store the answer.
              </p>
              <p>
                You type your card details on the payment provider&apos;s own
                page, Ziina or PayPal. We never receive or store your card
                number, the name on your card or your billing address. We send
                the provider the amount, the pack&apos;s name and our own payment
                number, not your email address or your CV. They handle your
                payment under their own privacy policies. If you pay with
                PayPal, it shows us your name, PayPal email address and country
                with the payment. We do not copy them into our database.
              </p>
              <p>
                If you are signed in, your dashboard also stores what you note
                about each saved application: its status, a company name if you
                type one, and the match score before and after tailoring. These
                are deleted with your account.
              </p>
              <p>
                There is one free tailored CV for each internet connection, with
                or without an account. To know it has been used we keep a
                scrambled code made from your internet address for{" "}
                {PRO_RETENTION.trialDays} days and, if you are signed in, a note
                in your account. We do not keep the address itself for this, and
                the code is not used for anything else.
              </p>
              <p>
                Deleting your account deletes your credits, your notes and your
                applications straight away. Unused credits you bought in the last{" "}
                {PRO_REFUND.lastDay} days are refunded, as the{" "}
                <Link href="/refunds" className="font-semibold text-accent underline underline-offset-2">
                  refund rules
                </Link>{" "}
                say. We keep a record of each payment (the pack, the amount, the
                dates, any refund and the provider&apos;s reference number) for{" "}
                {PRO_RETENTION.paymentYears} years after that, for tax and
                accounting. It no longer carries your email address or anything
                else from your account. A payment you started and did not finish
                is kept for up to 30 days, also without your email address, in
                case the money still arrives.
              </p>
            </Section>
          )}

          <Section title="Contact form">
            <p>
              The form on our{" "}
              <Link
                href="/contact"
                className="font-semibold text-accent underline underline-offset-2"
              >
                contact page
              </Link>{" "}
              collects your name, email, subject and message. Submissions are
              delivered to our inbox by Formspree, a form-handling service. We
              use what you send solely to reply to you.
            </p>
          </Section>

          <Section title="Analytics & cookies">
            <p>
              We use Google Analytics 4 (loaded via Google Tag Manager) to
              understand which pages help people, and Vercel Analytics for
              performance monitoring. Google Analytics sets two cookies
              (<code>_ga</code> and <code>_ga_…</code>, up to 400 days) on
              makemycv.ae and its subdomains. We run no advertising networks,
              no cross-site tracking of our own, and Google&apos;s advertising
              features are switched off.
            </p>
            <p>
              Whether those cookies are set depends on where you are and what
              you choose. If you visit from the EU, UK or Switzerland, nothing
              is collected until you press Accept. Elsewhere, analytics is on
              from the start and the bar at the bottom of the page lets you opt
              out in one tap. Your choice is kept in a small first-party cookie
              (<code>mmcv_consent</code>, one year) together with a region
              marker (<code>mmcv_geo</code>, 30 days) that holds only
              &ldquo;eu&rdquo; or &ldquo;row&rdquo; — never your country. Change
              your mind any time via{" "}
              <CookieSettingsLink className="font-semibold text-accent" />.
              Declining also removes the Google cookies already set.
            </p>
            <p>
              We also use Microsoft Clarity to understand how visitors use our
              pages, through clicks, scrolling and masked session recordings.
              All text on the page, including anything you type, upload or
              generate, is masked in your browser before anything is sent, so
              Clarity does not receive your CV content, and images are left
              out. Clarity is not loaded on an ATS report page. It follows the
              same choice as Google Analytics: in the EU, UK and Switzerland
              it is not loaded until you press Accept; elsewhere it runs from
              your first page until you opt out. Opting out stops it and
              removes its cookies. While it runs, Clarity sets two cookies on
              makemycv.ae (<code>_clck</code>, one year, and{" "}
              <code>_clsk</code>, one day) so that the pages of one visit
              belong together. We do not use Clarity for advertising and we
              do not let it link visits to an advertising profile.
              Microsoft&apos;s{" "}
              <a
                href="https://www.microsoft.com/privacy/privacystatement"
                className="font-semibold text-accent"
                rel="noopener noreferrer"
                target="_blank"
              >
                privacy statement
              </a>{" "}
              applies to the data Clarity collects.
            </p>
            <p>
              If you sign in to an account, one more cookie
              (<code>mmcv_session</code>) keeps you signed in. It is strictly
              necessary for that and is set only when you sign in.
            </p>
          </Section>

          <Section title="Ratings and quotes">
            <p>
              After you export a CV or read an ATS report we may ask how it
              went: one tap on a face, from &ldquo;Not good&rdquo; to
              &ldquo;Loved it&rdquo;, and then, if you like, a tap on what you
              liked or what went wrong. This is anonymous: we store the score
              (1 to 5), the reasons you tapped, which screen it came from, the
              date and a two-letter country code. The score counts towards the
              average on our home page, and the reasons of people who rated 4
              or 5 are shown there as totals (&ldquo;what people liked
              most&rdquo;), never one person&apos;s answer.
            </p>
            <p>
              You can also type a line. After a rating of 4 or 5, if you tick
              &ldquo;you may show this on makemycv.ae&rdquo;, that line — with
              the first name and role you typed, if any — may appear on
              makemycv.ae after we have read it. Nothing is published
              automatically, and you can ask us to remove a quote at any time.
              A line typed without the tick, or after a lower rating, is read
              only by us and is never shown.
            </p>
          </Section>

          <Section title="Email updates">
            <p>
              If you give us your email address for UAE job-search tips, we
              store the address, the date, which form you used and the exact
              wording you agreed to. Nothing is sent until you confirm from the
              email we send you; unconfirmed addresses are not used for
              anything. Every email carries a one-click unsubscribe link, which
              stops all mail at once. We never share, sell or append the list.
            </p>
          </Section>

          <Section title="Tips">
            <p>
              If you leave a tip, checkout happens on Ko-fi and is settled by
              PayPal. Your card details go to them, never to us — we receive
              only the tip and whatever name you choose to show.
            </p>
          </Section>

          <Section title="Who we share data with">
            <p>
              Only the service providers needed to run the product, each for one
              job: Vercel (hosting and the short-lived storage described above),
              Google (analytics), Microsoft (Clarity: masked session
              recordings), Formspree (contact form delivery), Anthropic
              (AI processing), Sentry (error monitoring), Supabase (ratings, the
              email list, the anonymous AI cost lines, and accounts with their
              saved applications{PRO_OPEN && ", credits and payment records"}, stored in the European Union), Resend (sending the emails you asked for,
              including sign-in codes), {PRO_OPEN ? "Ziina and PayPal (payments for Pro packs), " : ""}and Ko-fi/PayPal (tips). Some of these
              providers process data in the United States or Europe. We do not
              sell or rent personal data to anyone.
            </p>
          </Section>

          <Section title="Error monitoring">
            <p>
              When something breaks, we use Sentry to record the technical
              details of the failure so we can fix it. Sentry receives the error
              message, the code path that failed, the page you were on, and your
              browser and operating system version.
            </p>
            <p>
              It is deliberately configured not to receive the things that would
              identify you: no IP address, no cookies, no form contents, and no
              CV text. We do not use Sentry&apos;s session-replay feature, which
              would record your screen as you type — that is switched off in
              both our applications and we do not intend to turn it on. (The
              masked recordings described under &ldquo;Analytics &amp;
              cookies&rdquo; are made by Microsoft Clarity, which never
              receives what you type.) Sentry stores this data in the European
              Union.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              Under the UAE Personal Data Protection Law (Federal Decree-Law
              No. 45 of 2021) you can ask what we hold about you, ask for it to
              be corrected, or ask for it to be deleted. For most of what this
              site does, the honest answer is that we hold nothing — your CV is
              on your device. For anything we do hold (a contact-form email, an
              ATS report link, a rating quote, an email sign-up, an account
              and its saved applications{PRO_OPEN ? ", a purchase" : ""}), email{" "}
              <a
                href="mailto:hello@makemycv.ae"
                className="font-semibold text-accent underline underline-offset-2"
              >
                hello@makemycv.ae
              </a>{" "}
              and we&apos;ll sort it out. You can delete an account yourself on
              the JD Match page.
            </p>
          </Section>

          <Section title="Children">
            <p>
              MakeMyCV.ae is a job-seeking tool and is not directed at children
              under 16.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If how we handle data changes, this page changes with it, and the
              date at the top is updated. Meaningful changes will be called out,
              not buried.
            </p>
          </Section>
        </div>
      </section>
    </>
  );
}
