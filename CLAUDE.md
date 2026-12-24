# CLAUDE.md — makemycv-site

Marketing/content site for MakeMyCV (makemycv.ae) — UAE CV builder. Next.js 16 App Router + React 19 + Tailwind 4, Velite-powered MDX blog, deployed on Vercel, Sentry instrumented.

## MakeMyCV Pro (2026-12-22)

`/pro`, the card in the home hero and the section after "Applying to a
specific job?" sell nothing until the owner says so. `lib/pro/*` and
`components/pro/*` are byte-identical copies of makemycv-app's, where the full
test lives: edit both. Prices are in `lib/pro/content.ts` only; `npm run
test:pro` fails on one typed anywhere else, on a changed home page title and
on hype. `NEXT_PUBLIC_PRO_OPEN` stays empty until the app's
`NEXT_PUBLIC_KARAK_CREDITS` is switched on, then both go on in one release
(`content/llms.txt` is the closed text and `lib/llms.ts` swaps its Pro line when open; `NEXT_PUBLIC_PRO_FIXES` follows
the app's AI fixes switch).
"Pro" is the product, never a pack: the packs are Starter, Job Hunter and
Career Marathon (owner, 24 Dec 2026; its id stays `pro`).
**One Pro place on each page (2026-12-23).** `lib/pro-placement.ts` says which
card an article, an example role and a calculator gets, each about what that
page's reader is doing; the other pages draw one `<ProBand id="…" />`. Never
two on a page, never the same link words twice (`test:pro` checks both, and
that every article on the map exists). The menu's pill is `ProPill` and the
name beside a card is `ProName`: type and a gold PRO badge, never an icon (owner, 23 Dec);
for somebody who bought Pro the pill is gold with a crown and leads to the app's
dashboard, or navy with an outlined crown and "Top up" when the credits are used.
Only the app's server says so (`useProMember` in the Navbar asks
`https://app.makemycv.ae/api/member`, once a page and only while Pro is open; it is
held in memory, never stored, and until the answer everybody is a visitor);
"Home" is in the wide menu only from 1400px so that the pill fits. /pro has a
button that stays in reach on a phone, and it stands above the cookie banner
through `--mmcv-consent-clear` (`components/consent/ConsentClearance.tsx`,
copied from the app): anything else pinned to the bottom uses the same
property. The home page's title, description, headline and free button are not
Pro's to change.
In an article, `<ProCta />` draws the Pro card; every post already ends with
one. The human CV review (AED 79) is a separate paid service, so no page may
say that Pro is the only thing we sell. No Offer or Product schema while packs
are not on sale.
**What `NEXT_PUBLIC_PRO_OPEN=1` draws (built 2026-12-22, held on branch
`pro-switch-on`):** `/terms` and `/refunds` (404 before), the payments section
and provider names on `/privacy`, both pages in the footer and the sitemap, and
`llms.txt` with prices. Every number on them comes from `lib/pro/content.ts`;
`test:pro` fails on a typed one. The seller's name, licence, address and phone
are the owner's to type (`lib/config/seller.ts`): never invent or guess one.
A refund rule is for a change of mind and must keep the sentence that legal
rights are not limited. Never write "including VAT" or call a receipt a tax
invoice. The steps are in the app repo's `docs/pro-switch-on-runbook.md`.


**Packs are sold as fitted CVs, and the small movements (2026-12-24).** The rules
are in the app's CLAUDE.md ("A pack is a number of fitted CVs", "The small
movements"). `components/motion/*` is byte-identical with the app's. /pro has
its own share picture, `public/og/pro.png`: run
`node scripts/generate-pro-og.mjs` after changing the headline or the example.

## The voluntary tip (Ko-fi), kept apart from Pro (owner, 24 Dec 2026)

"Support the free builder" stands in the footer and on /about, and nowhere else on this site; /support is
the page about it. `lib/support/tip.ts` is a byte-identical copy of the app's. `FreePagesOnly` leaves it out
of the footer on /pro, /terms, /refunds and /human-cv-review: add a page that sells something to `PAID_PAGES`
(`lib/support/paidPages.ts`, whole addresses only: a prefix breaks the 404 page).
Copy may say that the builder is free and stays free, never that there is no paid part: MakeMyCV Pro is
optional, one-time packs, no subscription. `npm run test:support` holds all of it. The full rule is in the
app's CLAUDE.md.

## The feedback and review ask (2026-12-23)

"Did MakeMyCV help?" is one line of text in the footer, on /about and on /pro (`FeedbackLine`),
with a `mailto:` and, only when `NEXT_PUBLIC_REVIEW_URL` is set, a link to the public review page.
`lib/feedback/ask.ts` and `components/feedback/{FeedbackLine,FeedbackSeen}.tsx` are byte-identical
copies of the app's: edit both. The cards and the rules (nothing offered for a review, everybody
asked alike, no form) are in the app's CLAUDE.md. `npm run test:feedback` checks this side.

## Workflow rules

- **All work happens on `staging`.** `main` is production; do not commit to it directly. Every other branch has been deliberately deleted.
- Do not edit `.env.local` (real secrets). `.env.example` documents the shape.
- No `gh` CLI on this machine; remotes embed credentials — plain `git push origin staging` works.

## Commands

```
npm run dev        # velite dev & next dev (or use .claude/launch.json preview)
npm run build      # velite build && next build — the real gate; TS errors surface here
npm run lint       # eslint, --max-warnings=2 (strict — 3 warnings fail)
npm run test       # calculators + resignation-letter stress tests (tsx scripts)
npx tsc --noEmit   # fast type check without a full build
```

## Structure

- `content/blog/*.mdx` — blog posts (Velite collection `posts`, schema in [velite.config.ts](velite.config.ts))
- `content/templates/*.mdx` — CV template cards
- `app/` — App Router pages; calculators (gratuity, notice-period, annual-leave), resume-checker, jd-match, resignation-letter-generator
- `lib/seo.ts`, `lib/seo-schema.ts`, `lib/og-image.ts`, `lib/blog.ts` — SEO/metadata helpers
- `scripts/` — og-cover rendering (`render-og-covers.mjs`), calculator stress tests
- `PLAN.md` / `PROGRESS.md` / `DECISION_LOG.md` — active GEO build tracking; update PROGRESS.md when finishing content sessions

## Blog post conventions

- Frontmatter must match the Velite schema: `title` (≤100), `excerpt` (≤300), `date` (ISO), `category` (one of the six enum values), `tags`, `coverImage`. Set `dateModified` when refreshing an existing post — don't rewrite `date`.
- `faqs` array → FAQPage JSON-LD, but ONLY if the same Q/As are visible in the post body (schema must mirror visible content).
- Cover images live in `public/blog/covers/`; raster og:images are generated with `node scripts/render-og-covers.mjs`.
- Retiring/consolidating a post: delete the MDX AND add a 301 in `next.config.ts` `redirects()` (see existing old-blog-slug entries). Never leave a published slug 404ing.
- Do not re-add `rehypeAutolinkHeadings` — it broke heading extraction in syndication (see comment in velite.config.ts).
- After content changes, `npm run build` must pass — Velite validates frontmatter at build time.
- **After creating or editing any `content/blog/*.mdx`, ALWAYS run the `seo-reviewer` subagent on the changed file(s) before committing.** Apply all BLOCKER and SHOULD FIX findings; mention NICE items to the user.

## Blog content pipeline (Claude Code and Cowork follow the same steps)

Applies to any new post or refresh, however the work arrives. Cowork has this as the
`makemycv-blog-ship` skill; this section is the same pipeline for Claude Code.

**1. Dedup before writing anything.**
```
git ls-tree --name-only origin/main content/blog/
```
Never judge coverage from the rendered `/blog` index — it shows only ~6 cards and has already
caused one duplicate-topic mistake. Compare by *search intent*, not title wording. If an existing
post owns the same primary query, **refresh it** (`dateModified`, leave `date` alone) rather than
adding a cannibalising slug. Known collision clusters:
- ATS mechanics → `ats-cv-checklist-uae` (owns "do UAE employers use ATS" since 2026-12-05, when `does-dubai-use-ats` was merged into it with a 301), `cv-format-uae-2026`
- AI / ChatGPT CV → `can-chatgpt-write-cv` owns this intent outright
- Dubai job search → `how-to-get-a-job-in-dubai-2026`, `why-cv-ignored-dubai`, `uae-hiring-season-september`
- Making a CV → `how-to-make-cv-for-job-in-uae` vs `...-in-dubai` (already close; don't add a third)

**2. Verify every statistic against its source URL before it enters a draft.** Recurring failure
modes, all observed in real briefs:
- Paraphrase presented as a direct quote — confirm exact wording or don't quote.
- Invented precision — "64%" where the source says "nearly two-thirds".
- **Market conflation** — Gulf research often reports *Saudi* headline figures with a UAE
  sub-finding. This is a UAE site; label every figure with its market.
- Missing methodology — if sample size/fieldwork dates aren't published, say so in the post.

Drop what can't be verified; don't soften it.

**3. Content guardrails — never publish:**
- "Recruiters spend 6 seconds per CV" / "6–8 seconds" / "the 7-second rule" / "seven seconds".
  Real study, but US eye-tracking, not UAE. Acceptable as hero brand copy; **never in advice
  content, and never in `faqs:`** (that becomes FAQPage schema — the version Google and LLMs quote).
- "92% of UAE recruiters reject American-style resumes" and related callback figures — unsourced.
- **"CV", not "resume"** in human-facing copy. "Resume" only as ATS vocabulary.

**4. Every post gets an FAQ section** (5–7 entries) with matching `faqs:` frontmatter. Questions
phrased as real search queries; each answer must stand alone as a quotable extract.

**5. Write for AI citation as well as search:** self-contained claim sentences, source named and
dated inline with the figure, question-shaped headings, a stated position, honest caveats.

**6. Validate** — the Cowork skill ships `validate_post.py` (frontmatter limits, category enum,
FAQ↔body mirroring, dead internal links, banned claims, H1-in-body, thin sections). Then
`npm run build`, then the `seo-reviewer` subagent.

**7. Log** in `COWORK_CHANGELOG.md`, including any source corrections made, so they aren't
reintroduced next week.

## Consent, privacy and the app's feedback features (2026-10)

- `lib/consent.ts` and `components/consent/*` are **byte-identical copies** of the app's — change both
  repos together. The Consent Mode v2 default in `app/layout.tsx` must stay ahead of the GTM script;
  `proxy.ts` stamps the `mmcv_geo` region bucket it reads. A consent command must reach the
  dataLayer as a real `arguments` object (`pushConsentCommand`): GTM ignores a plain Array, which is
  how "Opt out" did nothing until the next page load before 2026-11-21. The app repo's
  `lib/consent.test.ts` pins the shape.
- **Microsoft Clarity (2026-12-11, behind `NEXT_PUBLIC_CLARITY_ID`).** `lib/clarity.ts` (+ test) and
  `components/analytics/Clarity.tsx` are **byte-identical copies** of the app's — change both repos together. Masked
  session recordings: loaded only with analytics consent (EU/UK/CH: not before Accept), never on an address with an
  id in it, `<body>` carries `data-clarity-mask="true"` (the calculators and the resignation letter show what a
  visitor typed), only event names are passed, and `c.bing.com` is left out of the security policy on purpose. The
  rules are in the header of `lib/clarity.ts`; the app's CLAUDE.md ("Microsoft Clarity") lists what changes together.
  The Clarity paragraph of `app/privacy/page.tsx` and the banner's sentence describe exactly this: a change to one is
  a change to the others, and unmasking anything is the owner's call.
- **The address analytics is given (2026-12-11).** `lib/pageLocation.ts` (+ test), `components/analytics/RouteTracker.tsx`
  and `CleanVercelAnalytics.tsx` are **byte-identical copies** of the app's — change both repos together. GA4 and
  Vercel Analytics get the page's address with only campaign tags in the query and no fragment (in the app the same
  file keeps checker report ids out). The inline `PAGE_LOCATION_SCRIPT` in `app/layout.tsx` must stay ahead of the GTM
  script and `<RouteTracker />` ahead of the page; GTM sends a page view on `mmcv_route_change`, and GA4's own
  "page changes based on browser history events" is off in the stream (on, every in-site navigation counts twice).
  `data-event` may hold several event names separated by a space (a free tool's CV link is `cta_click` and
  `free_tool_cta_click`, see `freeToolCtaAttrs` in `lib/inline-cta.ts`). Every event and its allowed values:
  `docs/analytics-events.md` in the app repo.
- `next.config.ts` ships a **Report-Only** CSP; violations reach Sentry via `instrumentation-client.ts`.
  Flip it to `Content-Security-Policy` only after a few quiet weeks in Sentry.
- `components/EmailSignup.tsx` posts to the app's `/api/subscribe`; the list, the double opt-in and the
  unsubscribe live in the app. Renders only with `NEXT_PUBLIC_EMAIL_SIGNUP=1`.
- `components/home/RatingsProof.tsx` is the only permitted social proof. Beside the ratings stands one message a
  supporter left on our public Ko-fi page (owner, 24 Dec 2026): word for word, with their public name and the link,
  about the free builder, and never on or beside anything of Pro. The rest is real first-party ratings from
  the app's summary endpoint, nothing below 25 ratings, quotes only after a human approved them. The
  `aggregateRating` node is emitted there and nowhere else.
  Since 2026-12-08 it also shows "What they liked most": how often each reason was tapped by people who
  rated 4 or 5 (`liked` / `likedFrom` in the summary), as percentages of real taps, not before 10 such
  answers, and never written up as a sentence nobody typed. `RATINGS_SUMMARY_URL` only exists to point
  a local build at a local app.
- `app/privacy/page.tsx` describes the cookies, the ratings and the email list in detail — any change to
  those behaviours changes that page (and `LAST_UPDATED`) in the same commit.

## Gotchas

- `withSentryConfig` wraps next.config — headers() and redirects() must survive any refactor there; verify with `curl -sI https://makemycv.ae/pricing`.
- Next 16 dynamic imports have a known gotcha (see memory / DECISION_LOG) — prefer static imports unless needed.
- **The page has to fit a 320px phone by itself.** The shared `Button` keeps a label on one line from 380px up and
  lets it wrap below (a 334px button pushed the home page sideways until 2026-12-23). Never hide a page that is too
  wide with overflow, and never pass `whitespace-*` to `Button`: it does not win over the base class.
  The app repo's `npm run smoke:pro` with `SMOKE_SITE` reads seven pages at 320, 344 and 360px.
- **A table that can be wider than a phone goes in `ScrollX`** (`components/ui/ScrollX.tsx`), not in a bare
  `overflow-x-auto` box: it takes keyboard focus only while it scrolls. Tables in articles get it by themselves (`lib/mdx.tsx`).
- **A page is built once.** Never read today's date in the first render (`useState(today)`): fill it in an effect, or React
  throws the server's page away. Interface icons are lucide, never emoji: Windows draws the UAE flag as "AE". Nothing is drawn over the
  top of a template picture, where the headshot is.
- `.velite/` and `tsconfig.tsbuildinfo` are generated; never hand-edit.
