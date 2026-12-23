import type { Metadata } from "next";
import Script from "next/script";
import { outfit, jetbrainsMono } from "@/app/fonts/site";
import { CleanVercelAnalytics } from "@/components/analytics/CleanVercelAnalytics";
import { Clarity } from "@/components/analytics/Clarity";
import { RouteTracker } from "@/components/analytics/RouteTracker";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { ConsentClearance } from "@/components/consent/ConsentClearance";
import { ExitFollowCard } from "@/components/ExitFollowCard";
import { CONSENT_DEFAULT_SCRIPT } from "@/lib/consent";
import { PARAM_KEYS } from "@/lib/analytics";
import { CLARITY_ID_PATTERN } from "@/lib/clarity";
import { PAGE_LOCATION_SCRIPT } from "@/lib/pageLocation";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  organizationSchema,
  webApplicationSchema,
  websiteSchema,
} from "@/lib/seo-schema";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  indexableRobots,
} from "@/lib/seo";
import "./globals.css";

/* Outfit (display + body — one geometric sans since the 2026-08 premium
   reskin) and JetBrains Mono (labels) are self-hosted. See app/fonts/site.ts
   for why: next/font/google fetches from gstatic at build time and broke a
   deploy on 2026-08-11. The blog-only faces (Plus Jakarta, IBM Plex Mono)
   were retired with the blog-index reskin; if route-scoped faces ever return,
   keep them OUT of this import or every route preloads them. */

// Matches the app + manifest (brand navy) so tab/PWA chrome is identical
// on both surfaces.
export const viewport = {
  themeColor: "#1B2A4A",
};

/* GTM container ID, read from the environment rather than hard-coded (GA4 audit,
   10 Aug 2026). Set ONLY in Vercel's Production environment, so localhost and
   preview deployments load no Google tag at all and cannot reach the production
   GA4 property — that audit found ~32 views from localhost plus five rogue
   `makemycv-site-*.vercel.app` hostnames over 28 days, and Tag Diagnostics rated
   the tag "Needs Attention" partly for it.

   Note this is the GTM CONTAINER id, not the GA4 measurement id. GA4
   (G-8MWPD87FJH) is configured inside the container, never in this codebase, so
   this single variable is the on/off switch for all Google analytics on the site.
   Setting it to a G- measurement id would request an invalid container and take
   analytics down silently.

   Format-guarded because the value is interpolated into an inline <script>. */
const RAW_GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GTM_ID =
  RAW_GTM_ID && /^GTM-[A-Z0-9]+$/.test(RAW_GTM_ID) ? RAW_GTM_ID : null;

/* Microsoft Clarity project id (2026-12-11, analytics audit row 11). Set ONLY
   in Vercel's Production environment, like the GTM id, so localhost and
   previews record nothing. The id is not a secret. Everything Clarity may and
   may not see is decided in lib/clarity.ts: read its header before touching
   this, the <body> attribute below or the security policy. Removing the
   variable switches Clarity off at the next deploy. */
const RAW_CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
const CLARITY_ID =
  RAW_CLARITY_ID && CLARITY_ID_PATTERN.test(RAW_CLARITY_ID) ? RAW_CLARITY_ID : null;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Free CV Builder for UAE Jobs",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Build a professional, ATS-friendly CV in minutes. Free CV builder designed for Dubai, Abu Dhabi & UAE job market. No sign-up required.",
  keywords: [
    "CV builder UAE",
    "resume builder Dubai",
    "free CV maker UAE",
    "ATS CV template",
    "professional resume Dubai",
    "CV maker Abu Dhabi",
    "job application UAE",
    "Gulf CV format",
  ],
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Free CV Builder for UAE Jobs",
    description:
      "ATS-friendly CV builder for Dubai & UAE. Free, instant PDF, no account needed.",
    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} homepage`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free CV Builder for UAE Jobs",
    description:
      "ATS-friendly CVs for UAE jobs. Free, fast, no sign-up.",
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
  robots: indexableRobots,
  verification: {
    // Google Search Console site verification — keep in place even after verified.
    google: "4-GkL9sPp54uDmGNaKlzJfRKR1PSVXFxgZKvE_RukQQ",
  },
  // Brand parity: identical favicon set to app.makemycv.ae — one brand, two
  // surfaces. The 2026-08 reskin regenerated this set from public/favicon.svg
  // (subtle gradient tile, 1.12x mark) — this repo is now the icon master;
  // copy favicon.{svg,ico} + favicon-96x96.png TO makemycv-app when syncing.
  // Order/sizes matter: the SVG carries sizes="any" so modern browsers pick
  // the vector; giving the ICO "any" (the old setup) made Chrome upscale the
  // tiny raster on high-DPI displays — that was the blurry tab icon.
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://app.makemycv.ae" />
        {/* Site-wide entity graph — Organization + WebSite + WebApplication,
            cross-referenced by @id so engines resolve one connected entity
            rather than three floating objects. Per-page schema (Article,
            FAQPage, BreadcrumbList) references these by @id.

            The Organization node carries the disambiguation payload:
            address (Dubai/AE), areaServed (UAE + GCC) and sameAs. That is what
            distinguishes this entity from the similarly-named European
            makemycv.* properties at the machine-readable level. */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              organizationSchema(),
              websiteSchema(),
              webApplicationSchema(),
            ],
          }}
        />
        {/* Google Tag Manager — lazyOnload keeps it off the critical path; GTM owns GA4.
            Renders nothing when NEXT_PUBLIC_GTM_ID is absent (localhost, previews). */}
        {/* Consent Mode v2 default (2026-10-24) — MUST run before GTM. EU/UK/CH
            visitors start with analytics denied, everyone else granted, a
            stored choice wins; ad_* is denied for all. See lib/consent.ts. */}
        {GTM_ID && (
          <Script id="consent-default" strategy="beforeInteractive">
            {CONSENT_DEFAULT_SCRIPT}
          </Script>
        )}
        {/* The address analytics is given for this page (2026-12-11): the
            page's own, with nothing in the query string but campaign tags and
            no fragment. Pushed before GTM loads, so the first page view
            already carries it. Shared with the app, where it also keeps
            checker report ids out of GA4. See lib/pageLocation.ts. */}
        {GTM_ID && (
          <Script id="page-location" strategy="beforeInteractive">
            {PAGE_LOCATION_SCRIPT}
          </Script>
        )}
        {GTM_ID && (
          <Script id="google-tag-manager" strategy="lazyOnload">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </head>
      {/* data-clarity-mask (2026-12-11): every text node and image under
          <body> is replaced in the browser before Clarity sends anything,
          whatever the Clarity project's masking mode is. The calculators, the
          resignation letter and the forms here show what a visitor typed, so
          the mask is on the whole page. To make a static heading readable in
          a recording, put data-clarity-unmask="true" on that element only.
          lib/clarity.test.ts fails without the mask. */}
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} antialiased bg-paper`}
        data-clarity-mask="true"
      >
        {/* Both blocks are gated on GTM_ID: with no container there is no gtag for
            the dispatcher to call, so shipping them off-production is dead weight. */}
        {GTM_ID && (
          <>
            {/* Google Tag Manager (noscript) — must be immediately after opening <body> */}
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
            {/* Delegated click listener: forwards [data-event] attributes to the
                GTM dataLayer.

                Until 2026-08-10 this called `window.gtag(...)` behind a
                `typeof window.gtag !== 'function'` guard. That guard NEVER
                passed. GA4 here is delivered by GTM, and GTM does not define
                the global `gtag()` wrapper — that comes from the manual gtag.js
                install snippet this site has never run. So every click on all
                21 [data-event] call sites returned early and recorded nothing,
                which is exactly why the 10 Aug 2026 GA4 audit found zero custom
                events. Do not reintroduce a gtag call here; see lib/analytics.ts.

                NOTE: each event name below still needs a Custom Event trigger
                and a GA4 Event tag configured AND PUBLISHED in container
                GTM-5H2LMVJT. Without that, these pushes land in the dataLayer
                and go no further. */}
            <Script id="data-event-dispatch" strategy="lazyOnload">
              {`
            document.addEventListener('click', function(e) {
              var el = e.target && e.target.closest ? e.target.closest('[data-event]') : null;
              if (!el) return;
              // One or more event names, separated by a space (2026-12-11:
              // a free tool's CV link is a cta_click AND a
              // free_tool_cta_click). One push per name, same parameters.
              var names = (el.getAttribute('data-event') || '').split(' ').filter(Boolean);
              if (!names.length) return;
              // Same reset as track(): GTM keeps the last value of every Data
              // Layer Variable across pushes, so every known key is cleared
              // first and only allow-listed data-* attributes are forwarded.
              var keys = ${JSON.stringify(PARAM_KEYS)};
              window.dataLayer = window.dataLayer || [];
              for (var n = 0; n < names.length; n++) {
                var payload = { event: names[n] };
                for (var k = 0; k < keys.length; k++) payload[keys[k]] = undefined;
                for (var i = 0; i < el.attributes.length; i++) {
                  var attr = el.attributes[i];
                  if (attr.name.indexOf('data-') === 0 && attr.name !== 'data-event') {
                    var key = attr.name.slice(5).replace(/-/g, '_');
                    if (keys.indexOf(key) !== -1) payload[key] = attr.value;
                  }
                }
                window.dataLayer.push(payload);
              }
            }, { passive: true });
          `}
            </Script>
          </>
        )}
        {/* Before the page, so a page's own events come after the address
            they belong to. See components/analytics/RouteTracker.tsx. */}
        {GTM_ID && <RouteTracker />}
        <Navbar />
        <main>{children}</main>
        <Footer />
        {GTM_ID && <ConsentBanner />}
        {/* The button that stays in reach on /pro stands above the banner. */}
        {GTM_ID && <ConsentClearance />}
        {/* Microsoft Clarity. Under the same condition as the banner: with no
            banner there is no way to say no, so there is no recording. */}
        {GTM_ID && CLARITY_ID && <Clarity projectId={CLARITY_ID} />}
        <ExitFollowCard consentBanner={!!GTM_ID} />
        <CleanVercelAnalytics />
      </body>
    </html>
  );
}
