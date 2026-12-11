import { JsonLd } from "@/components/seo/JsonLd";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";
import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "./ContactForm";

/* Indexable as of 2026-08-11. This page carried `index: false` while being
   linked from the footer on all 44 pages and excluded from the sitemap —
   confirmed unintentional. A noindexed page can never be surfaced as a
   sitelink, and Contact is one of the most conventional sitelink targets. */
export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the MakeMyCV team for questions, feedback, or partnership inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      {/* ContactPage node (2026-12-11): points at the Organization in the
          site-wide graph, which carries the email and the contact point. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${canonicalUrl("/contact")}#webpage`,
          url: canonicalUrl("/contact"),
          name: "Contact MakeMyCV.ae",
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
            Get in <span className="text-accent">Touch</span>
          </h1>
          <p className="mt-4 text-lg text-muted">
            Questions, feedback, or partnership inquiries. We read every
            message.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="bg-paper py-12 md:py-20">
        <div className="mx-auto max-w-xl px-6">
          <ContactForm />
        </div>

        {/* Info cards */}
        <div className="mx-auto mt-12 grid max-w-xl gap-4 px-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-sheet p-5 text-center shadow-float">
            <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Mail size={20} />
            </div>
            <p className="mt-2 text-sm font-semibold text-ink">Email</p>
            <p className="text-sm text-muted">
              <a
                href="mailto:hello@makemycv.ae"
                className="underline underline-offset-2 hover:text-ink"
              >
                hello@makemycv.ae
              </a>
            </p>
          </div>
          <div className="rounded-2xl bg-sheet p-5 text-center shadow-float">
            <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <MapPin size={20} />
            </div>
            <p className="mt-2 text-sm font-semibold text-ink">
              Based In
            </p>
            <p className="text-sm text-muted">
              Dubai, United Arab Emirates
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
