import Link from "next/link";
import { SupportLink } from "@/components/support/SupportLink";
import { Heart, Lock, MapPin } from "lucide-react";
import { FeedbackLine } from "@/components/feedback/FeedbackLine";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRO_OPEN } from "@/lib/config/proState";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";
import { SOCIAL_PROFILES } from "@/lib/social";

export const metadata = buildPageMetadata({
  title: "About Us — Built in Dubai",
  description:
    "Learn why MakeMyCV was built for UAE job seekers and how it helps candidates create professional, ATS-friendly CVs for Dubai and GCC jobs.",
  path: "/about",
});

const values = [
  {
    icon: MapPin,
    title: "UAE First",
    desc: "Every template, field, and default is optimized for Gulf hiring standards.",
  },
  {
    icon: Lock,
    title: "Privacy by Design",
    desc: `Your CV is built and saved in your browser, with no account needed. If you choose to sign in, the applications you save are kept in your account${PRO_OPEN ? ", with your credits and purchases if you buy any" : ", and nothing else"}. AI features and the ATS checker send only the text you submit, and the checker report deletes itself after 24 hours.`,
  },
  {
    icon: Heart,
    title: "Builder Free, Always",
    desc: `The CV builder, templates, downloads and ATS checker are free and stay free. MakeMyCV Pro${PRO_OPEN ? "" : ", launching soon,"} is optional: one-time packs, no subscription.`,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* AboutPage node (2026-12-11): says in machine-readable form that this
          page is about the Organization in the site-wide graph. It adds no
          fact of its own; every fact stays on the Organization node. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${canonicalUrl("/about")}#webpage`,
          url: canonicalUrl("/about"),
          name: "About MakeMyCV.ae",
          inLanguage: "en-AE",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORGANIZATION_ID },
          mainEntity: { "@id": ORGANIZATION_ID },
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper py-16 md:py-24">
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
            Built for the UAE.
            <br />
            <span className="text-accent">By Someone Who Gets It.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            MakeMyCV exists because getting a job in the UAE is competitive —
            and your CV is your first impression.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-paper py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-[36px] font-bold leading-[1.05] tracking-tight-2 text-ink md:text-[48px]">
            Why We Built This
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-2">
            <p>
              The UAE job market is unique. Recruiters here see CVs from
              candidates worldwide. Standing out means having a CV that&apos;s
              both visually clean and ATS-compliant — a combination that&apos;s
              surprisingly rare.
            </p>
            <p>
              Most online CV builders are built for Western markets. They
              don&apos;t account for UAE-specific fields like visa status,
              nationality, or the driving license that many Gulf employers ask
              for. We built MakeMyCV specifically for this market.
            </p>
            <p>
              We believe everyone deserves a professional CV — whether
              you&apos;re a fresh graduate in Sharjah, an expat professional in
              DIFC, or someone switching careers in Abu Dhabi. That&apos;s why
              the core tool is completely free.
            </p>
          </div>

          {/* Visible counterpart to the Organization node in lib/seo-schema.ts
              (address, areaServed, email). House rule: schema
              mirrors on-page content — if you change one, change both. These
              facts also state, in plain text, that this is the Dubai-based
              MakeMyCV.ae and not a similarly-named operator elsewhere. */}
          <dl className="mt-10 grid gap-x-8 gap-y-4 border-t border-line pt-8 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-ink">Domain registered</dt>
              <dd className="mt-1 text-muted">March 2025</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Based in</dt>
              <dd className="mt-1 text-muted">
                Dubai, United Arab Emirates
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Serving</dt>
              <dd className="mt-1 text-muted">
                The UAE, Saudi Arabia, Qatar, Kuwait, Oman &amp; Bahrain
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Contact</dt>
              <dd className="mt-1 text-muted">
                <a
                  href="mailto:hello@makemycv.ae"
                  className="underline underline-offset-2 hover:text-ink"
                >
                  hello@makemycv.ae
                </a>
              </dd>
            </div>
          </dl>

          {/* Trust section (2026-12-11). Every sentence here repeats something
              the site already says elsewhere (footer, home page, privacy
              policy, support page). Nothing new is claimed: no company
              registration, no street address, no person's name. Adding any of
              those is the owner's decision. */}
          <h2 className="mt-14 font-display text-[28px] font-bold leading-[1.1] tracking-tight-2 text-ink md:text-[36px]">
            Who runs MakeMyCV
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-2">
            <p>
              MakeMyCV.ae is built and run from Dubai by a solo developer. It
              is an independent project: it is not a recruitment agency or a
              job board, and it is not connected to the similarly named CV
              sites in other countries.
            </p>
            <p>
              The only addresses we use are{" "}
              <strong className="font-semibold text-ink">makemycv.ae</strong>{" "}
              for this site and{" "}
              <strong className="font-semibold text-ink">
                app.makemycv.ae
              </strong>{" "}
              for the CV builder and the tools.
            </p>
          </div>

          <h2 className="mt-12 font-display text-[28px] font-bold leading-[1.1] tracking-tight-2 text-ink md:text-[36px]">
            How it is free
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-2">
            <p>
              You can build a CV and download it without signing up and
              without paying, and the file has no watermark. We never ask for
              card details to build or download a CV.
            </p>
            <p>
              Tips are voluntary. They help cover hosting and AI, buy nothing
              extra, and what is free stays free.{" "}
              <SupportLink place="about" className="underline underline-offset-2 hover:text-ink" />
              , or read{" "}
              <Link
                href="/support"
                className="underline underline-offset-2 hover:text-ink"
              >
                where tips go
              </Link>
              .
            </p>
            <p>
              <Link
                href="/pro"
                className="underline underline-offset-2 hover:text-ink"
              >
                MakeMyCV Pro
              </Link>{" "}
              is the paid part{PRO_OPEN ? "" : ", and it is launching soon"}: it
              rewords your CV for one job ad. It is optional. You pay once for
              a pack of credits, with no subscription, and a tip is separate
              from it.
            </p>
          </div>

          <h2 className="mt-12 font-display text-[28px] font-bold leading-[1.1] tracking-tight-2 text-ink md:text-[36px]">
            What happens to your CV
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-2">
            <p>
              Your CV is built and saved in your own browser, with no account
              needed. The AI features and the ATS checker send only the text
              you submit to them, and a checker report deletes itself after 24
              hours. The{" "}
              <Link
                href="/privacy"
                className="underline underline-offset-2 hover:text-ink"
              >
                privacy policy
              </Link>{" "}
              lists what is sent, what is stored and which providers we use.
            </p>
          </div>

          <h2 className="mt-12 font-display text-[28px] font-bold leading-[1.1] tracking-tight-2 text-ink md:text-[36px]">
            How to reach us
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-2">
            <p>
              Email{" "}
              <a
                href="mailto:hello@makemycv.ae"
                className="underline underline-offset-2 hover:text-ink"
              >
                hello@makemycv.ae
              </a>{" "}
              or use the{" "}
              <Link
                href="/contact"
                className="underline underline-offset-2 hover:text-ink"
              >
                contact form
              </Link>
              . We read every message.
            </p>
            <FeedbackLine
              surface="about"
              linkClassName="font-semibold text-accent-deep underline underline-offset-2 hover:decoration-2"
            />
            <p>These are our only official profiles:</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {SOCIAL_PROFILES.map(({ id, label, url }) => (
                <li key={id}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper-2 py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="card-lift rounded-2xl p-8 text-center bg-sheet shadow-float"
              >
                <div className="w-14 h-14 rounded-2xl bg-accent shadow-sm-soft flex items-center justify-center text-white mx-auto mb-5">
                  <v.icon size={24} strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-2xl leading-[1.25] text-ink mb-3">{v.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
