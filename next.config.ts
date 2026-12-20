import type { NextConfig } from "next";
// `@sentry/nextjs/config` is the supported import path from SDK v10.7x on;
// the root import logs a deprecation at build time and stops working in v11.
import { withSentryConfig } from "@sentry/nextjs/config";

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    // REPORT-ONLY (2026-10-24): the marketing site had no CSP at all. This
    // observes for a few weeks via the securitypolicyviolation listener in
    // instrumentation-client.ts (reports land in Sentry), then flips to
    // Content-Security-Policy once the allow-list is proven complete.
    // Mirrors the app's enforced policy; GTM/GA hosts as in the app.
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      // *.clarity.ms (2026-12-11): Microsoft Clarity's tag (www.clarity.ms),
      // its library (scripts.clarity.ms) and, in connect-src, where it
      // uploads. c.bing.com is deliberately NOT listed: Clarity only calls it
      // to sync an advertising id, which needs ad consent, and lib/clarity.ts
      // always passes "denied".
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.clarity.ms",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://formspree.io https://app.makemycv.ae https://*.clarity.ms https://*.ingest.de.sentry.io https://vitals.vercel-insights.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com https://*.google.com https://www.google.ae https://stats.g.doubleclick.net https://*.doubleclick.net",
      "frame-src https://www.googletagmanager.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https://formspree.io",
      "frame-ancestors 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  trailingSlash: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "makemycv.ae" }],
        destination: "https://www.makemycv.ae/:path*",
        permanent: true,
      },
      {
        source: '/sitemap_index.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
      // Temporary while the human review can still be switched off, so a
      // browser never caches a redirect that later points at a 404.
      process.env.NEXT_PUBLIC_HUMAN_REVIEW === "1"
        ? { source: '/pricing', destination: '/human-cv-review', permanent: false }
        : { source: '/pricing', destination: '/support', permanent: true },
      // Old blog slugs (published briefly, then consolidated in 9350db9 and
      // 404ing since). 301 to their successors so any lingering index entries
      // and backlinks land on the live equivalents instead of a 404.
      {
        source: '/blog/chatgpt-write-cv-uae',
        destination: '/blog/can-chatgpt-write-cv',
        permanent: true,
      },
      {
        source: '/blog/best-cv-for-uae-jobs',
        destination: '/blog/best-cv-writers-uae',
        permanent: true,
      },
      // Thin Jan-2026 format guide retired 2026-08-05 — cannibalized the
      // comprehensive cv-format-uae-2026 post (same query intent).
      {
        source: '/blog/uae-cv-format-guide',
        destination: '/blog/cv-format-uae-2026',
        permanent: true,
      },
      // Retired 2026-11-21: same intent as /free-cv-maker-dubai, and Google had
      // left it crawled-not-indexed since October.
      {
        source: '/blog/cv-maker-dubai',
        destination: '/free-cv-maker-dubai',
        permanent: true,
      },
      // Merged 2026-12-05: its answer and FAQ now live in the ATS checklist, which
      // already covered its formatting rules; Google had dropped it from the index.
      {
        source: '/blog/does-dubai-use-ats',
        destination: '/blog/ats-cv-checklist-uae',
        permanent: true,
      },
      // Retired 2026-12-05: built on a US eye-tracking figure ("7 seconds") that
      // CLAUDE.md allows only as hero brand copy; its content already lived in
      // uae-cv-mistakes, why-cv-ignored-dubai and the ATS checklist.
      {
        source: '/blog/7-seconds-thats-it',
        destination: '/blog/uae-cv-mistakes',
        permanent: true,
      },
      // App paths guessed on the marketing host (2026-12-20). The builder and
      // its tools live on app.makemycv.ae; the same path on www was a 404, and
      // /builder is the address a person or an AI assistant naturally guesses.
      // Only paths that 404 here are listed: /resume-checker, /jd-match and
      // /templates serve their own pages on www and must stay as they are.
      // Next keeps the query string on a redirect, so utm parameters survive.
      {
        source: '/builder',
        destination: 'https://app.makemycv.ae/builder',
        permanent: true,
      },
      {
        source: '/preview/:templateId',
        destination: 'https://app.makemycv.ae/preview/:templateId',
        permanent: true,
      },
      {
        source: '/resume-checker/report/:reportId',
        destination: 'https://app.makemycv.ae/resume-checker/report/:reportId',
        permanent: true,
      },
      // Temporary on purpose: a marketing page could one day live at either
      // address, and a browser must not have cached a permanent redirect away
      // from it.
      {
        source: '/cover-letter',
        destination: 'https://app.makemycv.ae/cover-letter',
        permanent: false,
      },
      {
        source: '/linkedin-message',
        destination: 'https://app.makemycv.ae/linkedin-message',
        permanent: false,
      },
    ];
  },
};

// withSentryConfig WRAPS the config above — it does not replace it. Both the
// headers() block and the redirects() block (which carries the apex->www
// redirect and the old-blog-slug 301s) are preserved. If you refactor this
// line, verify a redirect still fires:
// `curl -sI https://makemycv.ae/pricing | grep -i location`.
export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  // Build-time only; never bundled. Without it the build still succeeds, you
  // just get minified stack traces.
  authToken: process.env.SENTRY_AUTH_TOKEN,

  silent: !process.env.CI,

  // Upload maps to Sentry, then delete them so they are not served publicly.
  widenClientFileUpload: true,
  sourcemaps: { deleteSourcemapsAfterUpload: true },

  // No tunnel — this site ships no CSP, so there is nothing to work around,
  // and proxying would add function invocations to a project that currently
  // runs zero.
  tunnelRoute: undefined,

  // Moved under `webpack` (the un-namespaced keys are deprecated in
  // @sentry/nextjs 10 and only apply to webpack builds; Turbopack ignores
  // them either way).
  webpack: {
    reactComponentAnnotation: { enabled: false },
    treeshake: { removeDebugLogging: true },
  },

});
