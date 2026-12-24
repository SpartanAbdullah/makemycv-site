import Link from "next/link";
import { FREE_TOOLS } from "@/lib/tools";
import { CookieSettingsLink } from "@/components/consent/CookieSettingsLink";
import { FeedbackLine } from "@/components/feedback/FeedbackLine";
import { Heart, MapPin } from "lucide-react";
import { PRO_OPEN } from "@/lib/config/proState";
import { HUMAN_REVIEW_ON } from "@/lib/features";
import { SOCIAL_PROFILES, type SocialId } from "@/lib/social";
import {
  IconFacebookGlyph,
  IconInstagramGlyph,
  IconLinkedInGlyph,
  IconMediumGlyph,
  IconThreadsGlyph,
  IconXGlyph,
} from "@/components/SocialIcons";
import { ProLink } from "@/components/pro/ProLink";
import { ProName } from "@/components/pro/ProName";
import { FreePagesOnly } from "@/components/support/FreePagesOnly";
import { SupportLink } from "@/components/support/SupportLink";

const SOCIAL_GLYPHS: Record<SocialId, typeof IconLinkedInGlyph> = {
  linkedin: IconLinkedInGlyph,
  instagram: IconInstagramGlyph,
  facebook: IconFacebookGlyph,
  x: IconXGlyph,
  threads: IconThreadsGlyph,
  medium: IconMediumGlyph,
};

/* Two columns by intent: Pages = the site itself; Free Tools = the GEO
   utility pages (kept out of Pages so the footer never reads as link soup). */
const pageLinks = [
  { href: "/", label: "Home" },
  { href: "/templates", label: "Templates" },
  { href: "/pro", label: "MakeMyCV Pro: a CV for each job" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  ...(HUMAN_REVIEW_ON ? [{ href: "/human-cv-review", label: "Human CV Review" }] : []),
];

/* `ctaId` marks the tool links the GA4 `cta_click` report follows; the
   delegated [data-event] dispatcher in app/layout.tsx reads the data-*
   attributes (GA4 audit §8, 2026-10-31). */
/* The same ten tools, under the same names, as the "More free UAE career
   tools" strip: both read lib/tools.ts (6A, 2026-12-20). */
const toolLinks: { href: string; label: string; ctaId?: string }[] = FREE_TOOLS.map((t) => ({
  href: t.href,
  label: t.title,
  ctaId: t.footerCtaId,
}));

export const Footer = () => (
  <footer className="border-t border-white/10 bg-ink text-white">
    {/* Container mirrors the nav/hero 1400px rhythm. */}
    <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-6 py-16 sm:grid-cols-2 md:grid-cols-4 md:px-10 xl:px-14">
      {/* Brand — white logo variant for dark backgrounds (same as the app) */}
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/logo-white.svg"
          alt="makemycv.ae"
          width={399}
          height={100}
          className="h-8 w-auto"
        />
        <p className="mt-2 text-sm text-white/60">
          Built for UAE job seekers.
          <br />
          Free, fast, ATS-friendly.
        </p>
        <p className="mt-4 text-xs text-white/50">
          Contact:{" "}
          <a
            href="mailto:hello@makemycv.ae"
            className="text-white/60 transition-colors duration-150 hover:text-gold-light"
          >
            hello@makemycv.ae
          </a>
        </p>
        <FeedbackLine
          surface="footer"
          className="mt-2 text-xs leading-relaxed text-white/60"
          linkClassName="underline decoration-white/30 underline-offset-2 transition-colors duration-150 hover:text-gold-light"
        />
        <p className="mt-2 text-xs text-white/50">
          <FreePagesOnly otherwise="Built in Dubai by a solo developer who cares.">
            <Link
              href="/support"
              className="transition-colors duration-150 hover:text-gold-light"
            >
              Built in Dubai by a solo developer who cares.
            </Link>
          </FreePagesOnly>
        </p>
        {/* Social: every owned profile, from lib/social.ts */}
        <div className="mt-4 flex flex-wrap items-center gap-1">
          {SOCIAL_PROFILES.map(({ id, label, url }) => {
            const Glyph = SOCIAL_GLYPHS[id];
            return (
              <a
                key={id}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`MakeMyCV on ${label}`}
                data-event="cta_click"
                data-cta-id={`social_${id}`}
                data-cta-location="footer"
                className="-ml-1 flex h-9 w-9 items-center justify-center text-white/60 transition-colors duration-150 hover:text-gold-light"
              >
                <Glyph className="h-[18px] w-[18px]" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
          Pages
        </p>
        <div className="flex flex-col gap-2">
          {pageLinks.map((link) =>
            link.href === "/pro" ? (
              <ProLink key={link.href} href={link.href} surface="footer" className="text-sm font-semibold text-gold-light">
                <ProName />
                <span className="ml-2">
                  <span className="sr-only">: </span>
                  <span className="mi-pen">{link.label.split(": ")[1]}</span>
                </span>
              </ProLink>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/60 transition-colors duration-150 hover:text-gold-light"
              >
                {link.label}
              </Link>
            ),
          )}
          <FreePagesOnly>
            <SupportLink place="footer" className="text-sm text-white/60 transition-colors duration-150 hover:text-gold-light" />
          </FreePagesOnly>
        </div>
      </div>

      {/* Free tools (GEO utility pages) */}
      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
          Free Tools
        </p>
        <div className="flex flex-col gap-2">
          {toolLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              {...(link.ctaId
                ? { "data-event": "cta_click", "data-cta-id": link.ctaId, "data-cta-location": "footer" }
                : undefined)}
              className="text-sm text-white/60 transition-colors duration-150 hover:text-gold-light"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* App CTA */}
      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
          Build Your CV
        </p>
        <a
          href="https://app.makemycv.ae"
          className="btn-primary inline-block px-5 py-2.5 text-sm font-semibold text-white"
          data-event="cta_click"
          data-cta-id="footer_start_free"
          data-cta-location="footer"
        >
          Build my UAE CV — free &rarr;
        </a>
        <p className="mt-2 text-xs text-white/50">
          No account needed. Takes 5 minutes.
        </p>
      </div>
    </div>

    {/* Giant brand wordmark — premium footer signature. Deliberately full-bleed
       (17vw) rather than bound to the 1400px grid above; the scale is the point.
       aria-hidden because it's decorative — the accessible brand name is already
       carried by the logo's alt text at the top of the footer. */}
    <div className="relative overflow-hidden px-4" aria-hidden="true">
      <span
        className="block select-none whitespace-nowrap bg-gradient-to-b from-white/[0.13] to-white/[0.015] bg-clip-text text-center font-display font-extrabold leading-[0.8] tracking-tight-2 text-transparent"
        style={{ fontSize: "clamp(3.25rem, 17vw, 13.5rem)" }}
      >
        MakeMyCV
      </span>
    </div>

    {/* Bottom bar */}
    <div>
      <div className="mb-6 h-px bg-white/10" />
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-2 px-6 pb-6 text-xs text-white/55 sm:flex-row md:px-10 xl:px-14">
        <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>&copy; 2026 makemycv.ae &mdash; All rights reserved.</span>
          <span aria-hidden="true" className="hidden text-white/25 sm:inline">
            ·
          </span>
          <Link
            href="/privacy"
            className="whitespace-nowrap transition-colors duration-150 hover:text-gold-light"
          >
            Privacy Policy
          </Link>
          {/* Pages that exist only while Pro packs are on sale. */}
          {PRO_OPEN &&
            [
              ["/terms", "Pro Terms"],
              ["/refunds", "Pro Refunds"],
            ].map(([href, label]) => (
              <span key={href} className="contents">
                <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                  ·
                </span>
                <Link href={href} className="whitespace-nowrap transition-colors duration-150 hover:text-gold-light">
                  {label}
                </Link>
              </span>
            ))}
          <span aria-hidden="true" className="hidden text-white/25 sm:inline">
            ·
          </span>
          <CookieSettingsLink className="whitespace-nowrap transition-colors duration-150 hover:text-gold-light" />
        </span>
        {/* One line of text with word spaces, not a row of boxes: the pin belongs to "UAE". */}
        <span className="whitespace-nowrap text-xs text-white/55">
          Made with{" "}
          <Heart size={13} aria-hidden="true" className="inline-block fill-red-500 align-[-2px] text-red-500" />
          <span className="sr-only">love</span> in{" "}
          <MapPin size={13} aria-hidden="true" className="mr-[0.25em] inline-block align-[-2px] text-gold-light" />
          UAE
        </span>
      </div>
    </div>
  </footer>
);
