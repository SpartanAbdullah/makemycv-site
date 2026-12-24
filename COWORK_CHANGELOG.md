# Cowork Changelog — makemycv-site

Newest entry on top. Every repo change made by Cowork gets an entry here before the task is
considered done. This is the shared handoff record between Cowork, Claude Code and Abdullah.

Format:

```
## [2026-12-24 17:43] The tip link: footer and About only, apart from Pro

**Goal:** owner's brief of 24 Dec: keep the Ko-fi path for the free builder, separate from Pro sales, and correct copy that sounded as if there would never be a paid option.
**Files:** new `lib/support/tip.ts` (shared with the app), `components/support/{SupportLink,FreePagesOnly}.tsx`, `lib/support/paidPages.ts`, `scripts/check-support.ts`; edited `Footer.tsx`, `TipJar.tsx`, `KarakPicker.tsx`, `app/{about,support,thanks,free-cv-maker-dubai}/page.tsx`, `ThanksMessage.tsx`, `components/home/FAQ.tsx`, `components/resume-checker/{PricingClarity,ResumeCheckerFAQ}.tsx`, `package.json`, `CLAUDE.md`
**Notes / risks / follow-up:**
- /pro, /terms, /refunds and /human-cv-review have a footer without a tip link; until now /pro had two links to /support.
- The checker page's "leave a tip" is gone, and two FAQ answers name MakeMyCV Pro as optional instead of asking for a tip (their FAQ structured data follows the visible text).
- /thanks speaks of a tip only to people who came from one, not to people who joined or left the email list.
- /support keeps its address, title and description. It says that a tip buys no credits and no pack.
- Mohamed Shazin's message on the home page was compared with Ko-fi on 24 Dec: word for word, name and link intact; a test pins it.
- Rollback point: site main `08d001b`, app main `0767b6f`. Release both together.
**Suggested commit:** feat(support): one quiet tip link in the footer and on About, apart from Pro

## [2026-12-24 16:37] The AED 99 pack is called Career Marathon

**Goal:** owner's brief of 24 Dec: "Pro" is the product, so the largest pack gets a name of its own. Prices, credits, what credits buy, the sale state, the free promise, titles, descriptions and the rubric unchanged.
**Files:** `lib/pro/content.ts`, `components/pro/pro.module.css` (shared with the app), `app/terms/page.tsx`, `lib/config/seller.ts` (the date of the terms), `CLAUDE.md`, `scripts/check-pro.ts`
**Notes / risks / follow-up:**
- The new name is on /pro, in the home page's pack list and on /terms (404 while sales are off). The share picture and the questions name no pack.
- /terms says "coming later" for the bullet-fix session and no more: "not on sale yet" would stand on a page that exists only once packs are on sale.
- Home at 360px and narrower: a pack's price starts where its words start.
- Rollback point: site main `1bb8fd8`, app main `6792171`. Release both together.
**Suggested commit:** feat(pro): the AED 99 pack is called Career Marathon

## [2026-12-24 16:08] MakeMyCV Pro: packs sold as fitted CVs, a share picture and the small movements

**Goal:** owner's brief of 24 Dec: sell fitted CVs and job packs first and credits second, fix four pieces of wording, and add seven named small movements. Nothing goes on sale; prices, the free promise, titles, descriptions and the rubric unchanged.
**Files:** new `components/motion/*` (shared with the app), `scripts/generate-pro-og.mjs`, `public/og/pro.png`; edited `lib/pro/{content,moments}.ts`, `components/pro/*` (shared), `components/home/{ProHome,RatingsProof,FAQ}.tsx`, `components/{Footer,EmailSignup}.tsx`, `components/ui/Button.tsx`, `components/templates/TemplateGrid.tsx`, `app/contact/ContactForm.tsx`, `app/{pro,support,free-cv-maker-dubai}/page.tsx`, `components/resume-checker/ResumeCheckerFAQ.tsx`, `app/globals.css`
**Notes / risks / follow-up:**
- /pro and the home section: see the app's entry of the same time. /pro has its own share picture; no other page's picture, title or description changed.
- Home: one sentence that Mohamed Shazin left on our Ko-fi page stands beside the approved review, with a link to it. If it is taken down there, take it down here (`SUPPORTER` in `RatingsProof.tsx`).
- The contact form keeps its place after sending: the button says "Sent" with a tick once Formspree has answered, and nothing can be sent twice.
- Home: the ratings and quotes moved up, before "Applying to a specific job?": they are about the free builder and must not read as proof for Pro.
- Footer: "Made with ♥ in UAE" is one line of text with even spaces.
- Rollback point: site main `e664be1`, app main `e9f3f85`. Release both together.
**Suggested commit:** feat(pro): packs sold as fitted CVs, share picture, small movements

## [2026-12-24 16:30] Design polish: blog, templates, Follow, tools and articles

**Goal:** owner's brief of 24 Dec: audit every major surface of both sites on a wide screen, 390px and 320px, and fix confirmed defects only. No redesign; words, prices, titles, meta, the Pro identity, the free promise and the sale state unchanged.
**Files:** new `components/ui/ScrollX.tsx`, `components/blog/CategoryIcon.tsx`; edited `app/globals.css`, `velite.config.ts`, `lib/mdx.tsx`, `CLAUDE.md`, `app/{about,author/makemycv-team,blog/[slug],free-cv-maker-dubai,templates,uae-job-ads-study}/page.tsx`, `components/blog/BlogIndexClient.tsx`, `components/{Navbar,seo/BuildOrCheck}.tsx`, `components/home/{HowItWorks,RatingsProof,SocialSection,TemplateShowcase}.tsx`, `components/resume-checker/AtsSystems.tsx`, `components/templates/TemplateGrid.tsx`, `components/tools/{CalculatorShared,GratuityCalculator,ResignationLetterGenerator}.tsx`, `components/ui/floating-icons-hero-section.tsx`, `components/pro/pro.module.css` (byte-identical with the app's).
**Notes / risks / follow-up:**
- `/blog`: six featured posts, each two columns wide, left the right third of the page empty. Every card is one column; "Featured" sits beside the category.
- Home: on a phone the floating tiles lay over "Follow MakeMyCV" and its buttons. Four tiles now, above and below the words, and they hold still for somebody who asked for less motion.
- Template cards: the badges covered the headshot. They stand at the foot of the sheet, and under it on a phone.
- `/resignation-letter-generator` threw the server's page away on every visit (the date was the day of the build). The date is filled in after the page wakes up.
- Articles: a checklist line is a drawn box and not an unnamed form control; no backticks around code; a wide table scrolls in its own box and can be reached by keyboard. One tilde ("~8 years") no longer strikes words out: `singleTilde: false`. No article was edited.
- Emoji used as icons on /about and in articles are line icons: Windows showed the UAE flag as "AE".
- Headings break into even lines (`text-wrap-style: balance`, in the base layer so a utility class wins).
- The narrowest phones: room between the wordmark and the PRO pill, "Build my UAE CV — free" on one line. The study's table shows its numbers on a phone and keeps "216 (72%)" together.
- Left alone on purpose: the blog covers' older colours (32 pictures), `/pro`'s share picture (meta), the ticks and crosses typed in five articles.
- Rollback point: site main `358a820`, app main `c98797d`. Release both together.
**Suggested commit:** style: design polish across the site

## [2026-12-23 18:15] Pro members are known: the PRO pill in the menu shows a crown

**Goal:** owner's brief of 23 Dec: somebody who bought MakeMyCV Pro is recognised on www too, and the pill takes them to their dashboard, or to a top-up when the credits are used.
**Files:** new `lib/pro/member.ts`, `components/pro/{useProMember.ts,ProCrown.tsx}`; edited `components/pro/{ProPill,ProLink}.tsx`, `pro.module.css` (all byte-identical with the app's), `components/Navbar.tsx`, `lib/config/proState.ts`, `lib/pageLocation.ts` (+ test), `lib/sentry-client.ts`, `app/privacy/page.tsx`, `CLAUDE.md`.
**Notes / risks / follow-up:**
- Nothing is on sale and nothing changes on screen now: while `NEXT_PUBLIC_PRO_OPEN` is empty nobody is asked about.
- When it is on, each page makes one small request to the app (`/api/member`): the answer is a word and a number, held in memory, never stored here.
- Prices, titles, meta and the free buttons are unchanged. Rollback point: main `da2224c`.
- From 1280px the menu keeps the visitor pill's width for a member's shorter one, so the links beside it do not move when the answer arrives.
- `/privacy`: one sentence about this question to the app, drawn only once Pro is open. Error reports no longer carry a control's title or label (`scrubLabels()`).
**Suggested commit:** feat(pro): members are known by a crown

## [2026-12-23 21:00] Home page fits phones of 344px and narrower

**Goal:** owner's brief of 23 Dec: the home page ran 14px off the side at 344px and 38px at 320px. Fix the cause, not hide it.
**Files:** `components/ui/Button.tsx`, `components/home/ApplyToJob.tsx`, `components/feedback/FeedbackSeen.tsx` (a comment, byte-identical with the app's), `CLAUDE.md`.
**Notes / risks / follow-up:**
- The cause: the shared button held every label to one line, so "Turn my experience into a CV" was always 334px wide. The `whitespace-normal` that "Tailor my CV to a job ad" passed in never took effect.
- Under 380px a label may now take two lines and the button's sides are 24px. From 380px up nothing changes.
- `/free-cv-maker-dubai` had the same fault from the same button and is fixed with it. Buttons on `/resume-checker` and `/jd-match` no longer stick out of their column.
- The text in the "When you apply" card no longer reaches the edge of the card at 360px.
- The check is in the app repo: `npm run smoke:pro` with `SMOKE_SITE`, seven pages at 320, 344 and 360px; it also fails if the page is cut off to fit.
- Titles, meta, words and prices are unchanged. Rollback point: main `b8f5de3`.
**Suggested commit:** fix(home): buttons may wrap on the narrowest phones

## [2026-12-23 19:30] MakeMyCV PRO: a name in type and a gold badge, no icon

**Goal:** owner's brief of 23 Dec: the small gold thread icon looked cheap and said nothing. Replace it everywhere with "MakeMyCV" and a gold PRO badge.
**Files:** `components/pro/{ProMark -> ProName,ProPill,ProCard,ProPage,ProBenefits}.tsx`, `pro.module.css` (byte-identical with the app's), `components/home/ProHome.tsx`, `components/Footer.tsx`, `CLAUDE.md`.
**Notes / risks / follow-up:**
- The thread stays in the before and after pictures only. The gold line through the four benefit pictures is gone too, and each picture now starts on the left edge of its words.
- "Launching soon" on navy is an outline, so PRO is the only solid gold in that line. The words are the same.
- Copy, prices, sale state, titles and meta are unchanged. The badge is typed "Pro" and drawn in capitals; in the footer the colon is read out and not drawn.
- An independent design and code review found no fault that blocks; its points are fixed (an underline inside the badge, a check that looked at too little, a narrow phone).
- The shared Pro files are byte-identical in both repos: release both together.
**Suggested commit:** style(pro): MakeMyCV PRO in type, no icon

## [2026-12-23 16:00] Feedback and review ask: one line in the footer, on /about and on /pro

**Goal:** the owner's brief of 23 Dec: people who got something out of MakeMyCV can easily email us or leave a review.
**Files:** `lib/feedback/ask.ts`, `components/feedback/{FeedbackLine,FeedbackSeen}.tsx` (all byte-identical with the app's), `components/Footer.tsx`, `app/about/page.tsx`, `app/pro/page.tsx`, `scripts/check-feedback.ts`, `package.json`, `.env.example`, `CLAUDE.md`.
**Notes / risks / follow-up:**
- `NEXT_PUBLIC_REVIEW_URL` is empty: only the email link is drawn.
- GTM steps for the three events are in the app repo, `docs/analytics-events.md`. Titles, meta and prices are unchanged.
- Rollback point: main `62760fb`.
**Suggested commit:** feat(feedback): feedback line in the footer, on about and pro

## [2026-12-23 18:00] MakeMyCV Pro, the gold thread: hero card, menu pill, one Pro place on each page, still not on sale

**Goal:** owner's brief of 23 Dec: Pro is impossible to miss and easy to want, while the free builder stays the main thing and nothing is sold.
**Files:**
- new: `lib/pro-placement.ts` (which page gets which card), `components/pro/ProBand.tsx`, the shared Pro files of the app's PR, `lib/consentClearance.ts`, `components/consent/ConsentClearance.tsx`.
- edited: `components/home/{ProHome,HeroSection}.tsx`, `app/page.tsx`, `components/{Navbar,Footer}.tsx`, `app/layout.tsx`, templates, CV examples, JD Match, checker, CV maker, job-ads study, blog and the four calculators, `content/llms.txt`, `scripts/check-pro.ts`, `CLAUDE.md`.
**Notes / risks / follow-up:**
- The home page's title, description, headline and free button are unchanged; the Pro card comes after them. The strip under the hero is gone: the card replaces it.
- One Pro place on each page, each with its own link words; internal links to /pro come from the page's own subject.
- "Home" left the wide menu below 1400px (the logo leads there) so that the pill fits.
- An independent design and code review before the PR found 33 faults, all fixed: the threads now light a word only when they reach it; the home example showed a missing language, which the tool never reports; "never adds" became "built not to add"; the free one is a tailored CV, not a job pack; the home card names MakeMyCV Pro and is short on a phone; Job Hunter comes first on a phone; the FAQ and llms.txt say what is free today.
- A second review of those fixes found three more, all fixed: the free/paid table said any pack covers "Every job you apply for" (now the real numbers, 3, 12 or 30); "Recommended" wrapped with an indent on a phone; Job Hunter comes first on a phone only while the packs have no buttons, so the keyboard order stays right at switch-on.
- Rollback point before this release: main `62760fb`.
**Suggested commit:** feat(pro): the gold thread across the site
## [2026-12-23 13:00] Pro switch-on, released with the switch off: new headline, no word of an offer

**Goal:** the owner's switch-on yes of 23 Dec: merge the held work, sell nothing yet. The real-money yes is NOT given.
**Files:** `lib/pro/content.ts` (byte-identical with the app's), `components/pro/ProPage.tsx` (same), `app/refunds/page.tsx` (hidden until packs are on sale; no longer mentions an offer price), `scripts/check-pro.ts`, `.env.example`.
**Notes / risks / follow-up:**
- The headline on /pro and in the home page section is "One CV gets you seen. Pro fits it to each job." The home page's title, description and hero are unchanged.
- "Launch offer coming" is gone: no discount is advertised or hinted at before the UAE promotion permit is confirmed. Do not set `NEXT_PUBLIC_KARAK_LAUNCH_START` before that.
- Rollback point before this release: main `136b2d5`. The owner's steps are in the app repo, `docs/pro-switch-on-runbook.md`.
**Suggested commit:** feat(pro): headline and no offer wording
## [2026-12-22 13:50] Pro switch-on, held: terms, refunds, payment privacy and llms.txt behind the switch

**Goal:** owner's brief of 22 Dec: the pages a buyer reads, matching /pro exactly, ready and not visible. HELD until his switch-on yes.
**Files:**
- new: `app/terms`, `app/refunds`, `components/legal/Legal.tsx`, `lib/config/seller.ts`, `lib/llms.ts`, `app/llms.txt/route.ts`.
- moved: `public/llms.txt` to `content/llms.txt` (served by the route; the text is the same while Pro is closed).
- edited: `app/privacy/page.tsx`, `components/Footer.tsx`, `app/sitemap.ts`, the shared Pro files, `scripts/check-pro.ts`, `scripts/check-role-examples.ts`, `.env.example`, `CLAUDE.md`.
**Notes / risks / follow-up:**
- With `NEXT_PUBLIC_PRO_OPEN` unset the visible text of the home page, /pro, /privacy, /support, /about, /jd-match, llms.txt and the sitemap was compared with production: the same.
- The terms were not read by a lawyer, are English only, and show the seller's licensed details only if the owner types them.
- The 5 years for payment records are not confirmed by an accountant.
- After an independent review: the free tailoring is one for each internet connection, with or without an account (the pages said more); PayPal shows us a payer's name, email and country and the policy says so; the refund rules are for a change of mind, and a fault after day 60 is paid another way; /about no longer says an account holds "nothing else" once packs are on sale; an offer with a first day still ahead is not announced.
**Suggested commit:** feat(pro): terms, refunds and payment privacy behind the switch (held)

## [2026-12-22 21:30] MakeMyCV Pro: /pro, a strip and a section on the home page, the menu, the footer, the tools and the blog

**Goal:** owner's brief of 22 Dec: make the paid offer findable, with nothing on sale until the owner's yes. Replaces the held price sentence of #74.
**Files:**
- new: `app/pro/page.tsx`, `components/home/ProHome.tsx`, `lib/pro/*` and `components/pro/*` (byte-identical copies of makemycv-app's), `lib/config/proState.ts`, `scripts/check-pro.ts` (`npm run test:pro`).
- edited: `app/page.tsx` (strip under the hero, section after the tailoring section), `components/home/FAQ.tsx` ("Is there a paid plan?"), `Navbar.tsx` (Pro link; tighter spacing from 1024 to 1279px, where the menu now stays on one line), `Footer.tsx`, `CalculatorShared.tsx` (one card under each free tool), `app/blog/[slug]/page.tsx` and `lib/mdx.tsx` (one card after each article, `<ProCta />` for use inside one), `lib/inline-cta.ts`, `app/sitemap.ts`, `.env.example`, `CLAUDE.md`.
**Notes / risks / follow-up:**
- The home page's title, description and hero are unchanged. No blog article was edited.
- `NEXT_PUBLIC_PRO_OPEN` stays empty until the app's Karak switch is on; then both in one release, or this site goes on saying "launching soon".
- The support page, the About page, the JD Match questions and `public/llms.txt` now name Pro. `llms.txt` is a static file: its "not on sale yet" is edited by hand at switch-on (`test:pro` fails until it is).
- The headline "Pro gets you shortlisted for each job" is the owner's wording; the line "No tool can promise an interview" sits with it on both pages.
**Suggested commit:** feat(pro): MakeMyCV Pro page, home strip and section, menu and quiet cards (nothing on sale)
## [2026-12-21 15:10] Wave 3A released: CTA wording, and the two privacy paragraphs that are true today

**Goal:** owner's approval of 21 Dec to release the held work in waves (app execution pack, app #113). Wave 3A on the site is #73 and part of #72, with app wave 3A.
**Files:**
- - merged: `cta-pass` (#73). Conflict: this changelog only.
- from `policy-ai-cost-clarity` (#72), two of its three commits: the anonymous AI cost log with the corrected Clarity cookie sentence, and the cover letter from a typed summary (6C is live since wave 2). `LAST_UPDATED` is 21 December 2026.
**Notes / risks / follow-up:**
- - NOT released: #72's third commit, the paragraph about AI fixes. That feature is still switched off, so the paragraph waits for the switch; #72 stays open for it.
- Nothing about payments, credits or a shared score is in the policy. No title, description or hero heading change.
- Typecheck, lint (2 warnings), tests and build pass on the combined branch.
**Suggested commit:** merge: wave 3A (CTA wording, privacy paragraphs true today)
## [2026-12-21 14:15] Wave 2 released: checker landing buttons, context carry 6B

**Goal:** owner's approval of 21 Dec to release the held work in waves (app execution pack, app #113). Wave 2 on the site is #65 and #69, with app wave 2.
**Files:**
- - merged: `checker-3a-landing`, `carry-6b`. Conflict: this changelog only (keep both).
**Notes / risks / follow-up:**
- - Typecheck, lint (2 warnings), tests, the carry check and the build pass on the combined branch. No title, description or hero heading change.
**Suggested commit:** merge: wave 2 (checker landing, carry 6B)
## [2026-12-21 13:40] Wave 1 released: made-up employers and universities in the samples

**Goal:** owner's approval of 21 Dec to release the held work in waves (app execution pack, draft app #113). Wave 1 on the site is #70, with app wave 1.
**Files:**
- - merged: `fictional-samples`. Conflict: this changelog only (keep both).
**Notes / risks / follow-up:**
- - Typecheck, lint (2 warnings), tests and build pass on the combined branch. No title, description or hero change.
**Suggested commit:** merge: wave 1 (fictional samples)
## [2026-12-20 23:59] CTA pass: outcome-led wording on the site's calls to action (branch `cta-pass`, DRAFT, not merged)

**Goal:** owner's brief (unattended queue, item 2). Generic calls to action become specific to the next step, in the product's voice: free, no sign-up, no watermark, honest, no hype.
**Files:**
- edited (words only): `components/Navbar.tsx`, `Footer.tsx`, `components/home/HeroSection.tsx` (the two links under the heading; the heading, title and meta are untouched), `FinalCTA.tsx`, `HowItWorks.tsx`, `TemplateShowcase.tsx`, `components/templates/TemplateGrid.tsx`, `components/seo/BuildOrCheck.tsx`, `components/resume-checker/FinalCTA.tsx`, `WhatWeCheck.tsx`, `PricingClarity.tsx`, `components/cv-maker-dubai/CvMakerHero.tsx`, `components/tools/*Calculator.tsx`, `ResignationLetterGenerator.tsx`, `app/resume-checker/page.tsx`, `app/free-cv-maker-dubai/page.tsx`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/cv-examples-uae/[role]/page.tsx`, `app/not-found.tsx`, `app/contact/ContactForm.tsx`.
- new: `docs/cta-inventory-2026-12.md` (every call to action with its destination and click id, and the old to new table with a reason per change).
**Notes / risks / follow-up:**
- NOT merged. 39 wordings changed. Click ids: 86 before, 86 after, none added, removed or renamed. No destination changed.
- Checked on the rendered pages at 1280 and 390 px: no button gained a line or overflows. Two first drafts did and were shortened ("Turn my experience into a CV", "Use this for my CV").
- Not used from the brief's examples: "we'll fix it" for the upload link (it promises a result; the link now says "Bring it and improve it here"). No "get hired", no percentage, no urgency: "Build your Dubai CV now" lost its "now".
- Not changed: nav labels (they are names of pages), the JD Match page's own buttons (held 6B rewrites them), the support page's karak buttons, blog post bodies, the hero heading, any title or meta.
- Conflicts to expect: 6B site (#69) in `BuildOrCheck.tsx` and the tool components; checker 3A site (#65) in the checker components; fictional samples (#70) in `TemplateGrid.tsx` / `TemplateShowcase.tsx`.
**Suggested commit:** feat(cta): outcome-led wording on the site's calls to action
## [2026-12-21 12:00] Home sample card: "NasimRide" replaces "NoorRide"

**Goal:** owner's instruction of 21 Dec. "NoorRide", the made-up employer on the home page's sample CV since 13 Dec, is the name of a real electric-cab app in Dubai (Noor Ride). One word, www only; the rest of the samples work stays in held draft PR #70.
**Files:**
- edited: `components/home/CvPhotoCard.tsx` (the employer line reads "NasimRide (sample company) · Dubai, UAE"). The "Sample CV · fictional person, company and figures" line and the read-out label are unchanged.
**Notes / risks / follow-up:**
- "NasimRide" was searched for on the web on 21 Dec and no company of that name was found; no trade-licence register was checked.
- #70 makes the same change, so it will merge without a conflict on this line.
- Checks: typecheck, lint at 2, `npm test`, `npm run build`.
**Suggested commit:** fix(copy): the home sample employer is NasimRide (NoorRide is a real company's name)
## [2026-12-21 10:45] Samples name no real organisation: gallery pictures, the home sample card, four sample lines (NOT released: draft PR, waits for the owner after the 28 Dec read)

**Goal:** owner + Muse brief of 21 Dec: a real company or university beside invented figures is replaced with a made-up one. Pairs with the app PR on the same branch name, which changes the data the gallery pictures are made from.
**Files:**
- edited: `public/templates/*` (19 previews and their thumbnails, recaptured from the app's new sample data), `components/home/CvPhotoCard.tsx` ("NasimRide (sample company)" for NoorRide, "Sidra Valley University (sample)" for the American University of Sharjah, the sheet's line now names the university too), `components/templates/TemplateGrid.tsx` and `components/home/TemplateShowcase.tsx` (one line under the previews: samples, made-up people, employers, universities and figures), `app/cv-examples-uae/page.tsx` (the oil-and-gas example no longer names ADNOC), `content/blog/professional-summary-examples-uae-cv.mdx` (two example summaries no longer name Jumeirah Group, Marriott International or the American University of Sharjah), `content/blog/adapt-pakistani-cv-for-uae-jobs.mdx` (the example line reads "[your university]", three places), `scripts/import-template-previews.mjs` (`PREVIEW_SRC`).
**Notes / risks / follow-up:**
- "NoorRide", live on the home page since 13 Dec, is the name of a real electric-cab app in Dubai (Noor Ride). The names in use were searched for; the list and what each search found are in the app repo, `docs/fictional-samples-2026-12.md`.
- Not changed: real organisations named as facts in articles (employers that hire, regulators, job sites), which carry no invented figures. The byline. Titles, descriptions and dates of the two blog posts.
- Checks: typecheck, lint at 2, `npm test`, `npm run build`.
**Suggested commit:** fix(samples): made-up employers and universities in the gallery, the sample card and example lines (held)
## [2026-12-20 23:00] Context carry 6B: the calculators, the letter and the example pages hand over what was entered (branch `carry-6b`, DRAFT, not merged)

**Goal:** owner + Muse brief of 20 Dec, Part B. **Held: not to be merged or deployed before Abdullah approves after the 28 Dec read of Step 1 experiment 1B.** The builder's half is the draft PR on `makemycv-app` (`carry-6b`); the two go out together. Built on top of 6A.
**Files:**
- new: `lib/carry.ts`, `scripts/check-carry.ts` (`npm run test:carry`, part of `npm test`).
- edited: `components/tools/NoticePeriodCalculator.tsx` (two links under the result: "Write my resignation letter with this notice period" and "Put this notice period on my CV"), `components/tools/ResignationLetterGenerator.tsx` (reads the notice brought over; the button "Start my CV with my name, job title and company" and the sentence saying how the details travel), `app/cv-examples-uae/[role]/page.tsx` (the role's job title), `app/free-cv-maker-dubai/page.tsx` + `components/cv-maker-dubai/CvMakerHero.tsx` (the city), `app/jd-match/page.tsx` + `components/jd-match/JdMatchFinalCTA.tsx` ("Build & match" opens the app's JD Match screen), `package.json`.
**Mechanism:**
- **Notice calculator → letter (www to www):** the situation, the contract's notice days and the start date go into this site's sessionStorage on the press of the link and are removed by the letter page as it reads them. Nothing in the address. Not offered when the employer ends the contract.
- **To the builder, nothing personal:** one word in the address from a closed list (`notice_14|30|60|90`, `role_<slug>`, `city_dubai`). The builder ignores any other word and removes it at once.
- **Letter → builder (name, job title, company):** one button, which says what it carries. The details go from this tab to the builder's tab with `postMessage` addressed to the builder's origin, only to the tab this page opened, once. Not in an address, a cookie, storage or a request. The card's sentence says so, and "nothing you type here is sent to a server" at its foot stays true.
- No analytics event carries any of these values. Two new `cta_id` values on existing events: `notice_carry_availability`, `resignation_carry_build_cv`.
**Notes / risks / follow-up:**
- A notice period the builder has no option for (45 days, say) carries nothing to the builder: the link is not drawn.
- The letter's button opens the builder without `noopener`, on purpose (see the app's note).
- Checked end to end from the app repo (`npm run smoke:carry`, 63 checks, both production builds at their real addresses, 390 px).
**Suggested commit:** feat(carry): hand the notice period, the example's job title, the city and the letter's details to the next page

## [2026-12-20 21:00] Free tools 6A: one tool list, build and check at the same weight, copy buttons on example bullets

**Goal:** owner + Muse brief of 20 Dec (Part A, www only). 354 sessions landed on the free tools in the audit window and none exported. No builder, analytics-event or title change.
**Files:**
- new: `lib/tools.ts` (the ten free tools, once), `components/seo/BuildOrCheck.tsx` (the build and check buttons as one pair, and the pair in a card), `components/ui/CopyLineButton.tsx`, `scripts/check-tool-inventory.ts` (`npm run test:tools`, part of `npm test`).
- edited: `components/Footer.tsx` and `components/seo/CareerToolLinks.tsx` read `lib/tools.ts`: the footer gains JD Match, the strip gains Cover Letter and UAE Job Ads Study, and "ATS Checker" in the footer is "ATS CV Checker" like everywhere else.
- edited: `components/tools/CalculatorShared.tsx` — under each calculator's result and the resignation letter, "Build my CV" and "Check my CV" are the same button side by side (the checker was not offered there before); the guide link stays under them.
- edited: `app/cv-examples-uae/page.tsx` (mid-page card after the six rewrites; a copy button on each strong bullet), `app/cv-examples-uae/[role]/page.tsx` (copy buttons), `app/uae-job-ads-study/page.tsx` (the pair in place of "Build your CV free" + JD Match; JD Match is the link under it), `lib/mdx.tsx` + `content/blog/ats-cv-checklist-uae.mdx` (`<BuildOrCheck />` after item 5).
**Notes / risks / follow-up:**
- **Cover letter (item 2 of the brief) is not in this release.** The cover letter page is in the app, and it already shows "Your CV is empty on this device … Build my CV" when the CV is empty. Making that clearer is an app change, so it is on the held 6B branch, not here.
- **Copy buttons.** The strong bullets are illustrations with figures that belong to nobody, so the button answers "Copied" with "Now replace the figures with your own." every time. The text is not sent anywhere.
- **Tracking uses what exists.** No new event or parameter. New `cta_id` values on `cta_click`: `<tool>_result_check_cv`, `study_check_cv`, `cv_examples_mid_build_cv` / `_check_cv`, `ats_checklist_mid_build_cv` / `_check_cv`, and `<page>_tools_cover_letter` on the strip. The calculators' check button also sends `free_tool_cta_click` with `cta: check`, a value that was already on the list. Existing ids are kept (`<tool>_result_build_cv`, `study_build_cv`).
- The calculators' build button reads "Build my CV" (was "Build my UAE CV — free"); "Free, no sign-up" is still in the sentence above it.
- `content/blog/ats-cv-checklist-uae.mdx` gained one component line and no wording, so `dateModified` is not set. The `seo-reviewer` subagent was not available in this session and was not run on it.
- "40+ UAE-tuned checks" in the strip's checker line is unchanged (see the 3A draft PR's note).
**Suggested commit:** feat(tools): one tool list for footer and strip; build and check at equal weight; copy buttons on example bullets

## [2026-12-20 15:30] Home page: title and description lead with the search and the free download

**Goal:** owner + Muse brief of 20 Dec. In the UAE the home page is shown as often and in the same place for its "format" searches and is clicked half as much. Home page only; every other page's title waits 2 to 4 weeks so each change can be read by itself.
**Files:**
- edited: `app/page.tsx` — title "UAE CV Format 2026: Free ATS CV Builder, No Sign-Up | MakeMyCV.ae" (was "MakeMyCV.ae — Free ATS CV Builder for UAE Jobs"); description "Build and download free — no sign-up, no watermark, no paywall at download. Visa status, nationality and notice period built in. ATS-ready UAE CV format."
- edited: `components/home/HowItWorks.tsx` — the heading starts "Make your CV in the UAE format." so one visible heading says what the title leads with. The hero is unchanged.
**Notes / risks / follow-up:**
- Search Console, UAE, named searches, 20 Nov–17 Dec against 23 Oct–19 Nov. Home page: 318 clicks against 369, 9,681 impressions against 8,559, position 3.9 against 4.4. Its "format" searches: 57 clicks against 109 on 2,401 against 2,393 impressions, position 3.6 against 3.5. Its brand searches: 124 clicks against 105. `/free-cv-maker-dubai`: 0 clicks against 1 on 241 impressions. `/resume-checker`: 19 against 6 on 926.
- Each claim was checked: no account is needed to build or download (the one email question before a download has "Download anyway"), no PDF carries a mark (the old "Free Plan" mark is unreachable since 2026-05-31), nothing is paid at download.
- The title is 65 characters with the brand at the end; Google may cut it or rewrite it. The brand used to lead because the page must win the search "makemycv" against makemycv.com: watch brand clicks (about 30 a week in the UAE) after this.
- "2026" in the title needs changing in January 2027.
- og:title and twitter:title follow the same string (`buildPageMetadata`). Structured data is unchanged.
- Annotate the deploy time. Read after 28 days; nothing else on the home page should change before then.
**Suggested commit:** feat(seo): home title and description lead with the UAE CV format search and the free download

## [2026-12-20 13:00] Redirects: app paths guessed on www go to the app

**Goal:** owner's brief of 20 Dec. `www.makemycv.ae/builder` (and `makemycv.ae/builder`, which lands on www first) showed "Page not found". The builder lives on `app.makemycv.ae`, and `/builder` is the address a person or an AI assistant guesses or shares.
**Files:**
- edited: `next.config.ts` — five entries in `redirects()`: `/builder`, `/preview/:templateId` and `/resume-checker/report/:reportId` permanently (308) to the same path on `app.makemycv.ae`; `/cover-letter` and `/linkedin-message` temporarily (307), so a marketing page can still be built at either address later.
**Notes / risks / follow-up:**
- Checked on production before the change (20 Dec): those five returned 404 on www and 200 on the app. `/resume-checker`, `/jd-match` and `/templates` serve their own pages on www and are untouched. `/account`, `/pack` and `/tailor` are 404 on both hosts and are left alone.
- The query string is kept (Next does this for redirects), so `?utm_source=…` reaches the app.
- Not changed: `/resume-checker/report` with no id (Google logged `/resume-checker/report/` as a 404 on 11 Dec). It is a 404 on the app too, so it is not a guessed app path; its source link is still to be found.
- No page, copy, analytics or consent change. Annotate the deploy time: visits that used to dead-end now reach the builder.
**Suggested commit:** fix(redirects): send guessed app paths on www to app.makemycv.ae
## [2026-12-18 19:45] Checker page: buttons go to the upload box; the sample score matches the app (DRAFT, held with app checker 3A)

**Goal:** owner + Muse brief of 18 Dec (checker 3A): one sample score, and no second landing page between this page's button and the upload. Released together with the app's `checker-3a` branch, after the owner's approval; not before.
**Files:**
- edited: `app/resume-checker/page.tsx`, `components/resume-checker/FilterProblem.tsx`, `FinalCTA.tsx`, `PricingClarity.tsx`, `WhatWeCheck.tsx` — the five "check my CV" buttons link to `https://app.makemycv.ae/resume-checker#resume-checker-dropzone`. The structured data keeps the plain address.
- edited: `components/resume-checker/HeroVisual.tsx` — the sample counts to 82 and reads "Strong" (was 87 "Good"); the words and cut points while it counts are the app's (Getting started below 40, Almost there below 65, Strong below 85, Excellent).
**Notes / risks / follow-up:**
- The fragment works on the app today (the box has that id); the app branch adds a small top margin for it. Analytics drop fragments, so no report changes.
- The four category bars in the hero card (92 / 88 / 79 / 90) are unchanged: decorative, and the report's new groups are a wording decision for this page.
- The page still says "44 checks" where it reads the app's checklist; the new report groups them into 23 rows. Copy for the owner.
- **20 Dec, owner's brief:** the page said "44 individual checks" while a 3A report lists 23. `lib/checkerChecklist.ts` gains `REPORT_CHECK_COUNT = 23`; "What the checker looks at" and the first FAQ answer (and so its FAQPage entry) now say 23 checks built from 44 signals, and the four category cards count "signals". The sentence "it does not check for nationality" became "listed in your report but carries no points", which is what 3A does. `CHECK_COUNT` stays 44: it is what the app's endpoint returns and the contract script compares.
- Not changed, for the owner: "40+ UAE-tuned checks" on the checker page's title and description, its steps, three calculators, the examples hub and the home tool card. It is true of the signals and no longer of the rows on a report.
**Suggested commit:** fix(checker): link straight to the upload box; one sample score

## [2026-12-18 14:30] Analytics: `email_present` joins the shared key list

**Goal:** the app's Step 1 experiment 1B (app PR #82, 18 Dec) adds `email_present` (`yes` / `no`) to `cv_export`. The key list in `lib/analytics.ts` is kept the same in both repos, so the key is added here too.
**Files:**
- edited: `lib/analytics.ts` (`PARAM_KEYS` gains `email_present`).
**Notes / risks / follow-up:**
- This site never sends the key. The only effect is that `track()` resets it, like the other app-only keys on the list. No page, copy or tag changes.
**Suggested commit:** chore(analytics): add email_present to the shared key list

## [2026-12-13 14:30] Wording honesty: sample CV, notice calculator line, "inputs aren't stored", solo developer

**Goal:** owner's approval of 13 Dec to pull the wording-only fixes from the trust-bug report forward. Copy only: no title, description or H1 of the home page, no calculator logic, no URL parameter, no analytics change.
**Files:**
- edited: `components/home/CvPhotoCard.tsx` — the sample CV's employer is "NoorRide (sample company)" (was Careem), and the sheet carries the line "Sample CV · fictional person, company and figures"; the read-out label says the same.
- edited: `app/notice-period-calculator/page.tsx` — the link to the letter generator no longer says "with this notice period built in" (nothing is carried over); it says the notice period is entered there.
- edited: `components/tools/CalculatorShared.tsx`, `app/resignation-letter-generator/page.tsx` — "Your inputs aren't stored" (was "Nothing stored"): analytics record the visit by default outside the EU, UK and Switzerland, the typed figures are not kept.
- edited: `app/support/page.tsx`, `app/thanks/page.tsx`, `components/KarakPicker.tsx`, `app/privacy/page.tsx`, `app/blog/page.tsx`, `app/contact/page.tsx` — "the MakeMyCV team" gives way to MakeMyCV / the developer, as the About page and the footer say.
**Notes / risks / follow-up:**
- Not changed, for the owner: the blog byline "MakeMyCV Team" (32 posts, the `/author/makemycv-team` page and its address, the author node in `lib/seo-schema.ts`, two "Written by the MakeMyCV Team" lines in posts). Renaming it changes an address and markup, which is more than wording.
- Not changed: "American University of Sharjah" on the sample CV, and the real employers named in example text elsewhere (ADNOC, Emaar).
- Checks: typecheck, lint at 2, `npm test`, `npm run build`, the home page card at 1280px and 375px.
**Suggested commit:** fix(copy): fictional sample employer, honest calculator and badge wording, one identity


## [2026-12-11 17:10] About page: "Domain registered: March 2025" replaces "Founded 2026"; no founding date in the markup

**Goal:** owner's instruction of 11 Dec, after the registrar's certificate showed the domain was registered on 16 Mar 2025. The page and the Organization node said "Founded 2026", which nothing on record supports.
**Files:**
- edited: `app/about/page.tsx` — the first row of the facts list reads "Domain registered" / "March 2025".
- edited: `lib/seo-schema.ts` — `foundingDate` removed from the Organization node, with a note not to add one without the owner.
**Notes / risks / follow-up:**
- Nothing else changed. No founding date is claimed anywhere on the site now.
- Checks: typecheck, lint at 2, `npm run build`; the Organization node read from the built page.
**Suggested commit:** fix(about): show the domain registration month, drop the unsupported founding year

## [2026-12-11 16:15] Brand trust: About page says who runs the site, how it is free and how to reach us; AboutPage and ContactPage markup

**Goal:** owner's approval of 11 Dec to pull the brand-trust fix forward. A search for the brand shows a scam-detector.com page that calls the site suspicious (18.6/100, "domain age: less than a month"; its own page says "Domain Creation Date: Not Found"). The About and Contact pages, the footer links and the Organization / WebSite graph already existed; this adds the parts a reader checking the site looks for.
**Files:**
- edited: `app/about/page.tsx` — four sections under the facts list: "Who runs MakeMyCV" (solo developer in Dubai, independent, the two addresses we use), "How it is free" (no sign-up, no payment, no watermark; tips), "What happens to your CV" (the values card's own wording, link to the policy), "How to reach us" (email, contact form, the list of official profiles from `lib/social.ts`). An `AboutPage` node that points at the Organization.
- edited: `app/contact/page.tsx` — a `ContactPage` node; the email address is a link.
**Notes / risks / follow-up:**
- Every sentence repeats something the site already says (footer, home page, support page, privacy policy). No person's name, street address, company registration or domain date was added: each is the owner's decision. The registry's WHOIS shows a registrant name but no creation date; the first certificate for the domain is dated 16 Mar 2025, while the page and the schema say "Founded 2026". Left as is until the owner confirms the registration date from the registrar account.
- Title, description and H1 of both pages are unchanged, and nothing on the home page changed. No analytics change. Organization `sameAs` unchanged (six profiles; YouTube is not in `lib/social.ts` yet).
- Checks: typecheck, lint at 2, `npm run build`; the page at 1280px and 375px (no sideways scroll); the JSON-LD read from the built page.
**Suggested commit:** feat(about): who runs the site, how it is free, how to reach us; AboutPage and ContactPage markup

## [2026-12-11 05:05] Microsoft Clarity: masked session recordings, behind `NEXT_PUBLIC_CLARITY_ID`, and the privacy wording for it

**Goal:** the last open row of the Phase 2 analytics approval (11 Dec). Same install as the app (see the app's changelog entry of the same time for the design and the test results). **The privacy page and banner wording in this change wait for the owner's final yes; do not merge before it.**
**Files:**
- new: `lib/clarity.ts` (+ test), `components/analytics/Clarity.tsx` — byte-identical copies of the app's.
- edited: `app/layout.tsx` (`data-clarity-mask="true"` on `<body>`; `<Clarity />` only with a valid project id and the consent banner), `next.config.ts` (`https://*.clarity.ms` in the report-only policy's `script-src` and `connect-src`; no `c.bing.com`), `lib/analytics.ts` (`track()` passes the event's name to Clarity), `components/consent/ConsentBanner.tsx` (the sentence names Microsoft Clarity; same file in the app), `package.json` (`test:analytics` runs the Clarity tests too), `.env.example`, `CLAUDE.md`.
- edited: `app/privacy/page.tsx` — a Clarity paragraph under "Analytics & cookies" (the approved wording plus what the install does: not loaded on an ATS report, follows the cookie choice, its two cookies, no advertising), one line in "The short version", Microsoft in the provider list, one sentence in "Error monitoring" so "we do not use session replay" stays true of Sentry without denying Clarity, the date, and the header comment.
**Notes / risks / follow-up:**
- Checked on a production build from localhost with the real project id: an EU visitor with no choice makes 0 requests to Clarity; after Accept it loads; on the gratuity calculator the typed figures were in no upload; the whole page is masked.
- The banner's question is four lines on a 375px phone (170px tall).
- The site cannot see whether the app has Clarity on. Switching it off means removing the variable in both Vercel projects and this paragraph in one release.
- Checks: typecheck, `npm run test:analytics` (84 tests), lint at 2, `npm run build`.
**Suggested commit:** feat(analytics): Microsoft Clarity behind NEXT_PUBLIC_CLARITY_ID, and the privacy policy and banner wording for it

## [YYYY-MM-DD HH:MM] Short title
**Goal:** why — the task, and which business objective it serves
**Files:**
- created / edited / deleted: path — what and why
**Notes / risks / follow-up:** anything to know before building on this
**Suggested commit:** type(scope): concise description
```

---

## [2026-12-11 16:30] Analytics audit, Phase 2: a clean address for analytics, and `free_tool_cta_click`

**Goal:** the owner's and Muse's approval of 11 Dec to the Phase 1 analytics audit. The site's share: the same clean-address mechanism as the app (row 6 and row 10), and the new event for the four free tools, which had 354 sessions and no export in the audit window. Branch `analytics-phase2`, cut from `main` (not `staging`, which holds other unreleased work).
**Files:**
- created: `lib/pageLocation.ts`, `lib/pageLocation.test.ts`, `components/analytics/RouteTracker.tsx`, `components/analytics/CleanVercelAnalytics.tsx` — byte-identical copies of the app's. The address analytics is given is the page's own with nothing in the query but campaign tags and no fragment; a page view is pushed on a change of path (`mmcv_route_change`).
- edited: `app/layout.tsx` — the inline `PAGE_LOCATION_SCRIPT` ahead of the GTM script, `<RouteTracker />` ahead of the page, `<CleanVercelAnalytics />` in place of `<Analytics />`. The `[data-event]` dispatcher now takes several event names in one attribute, separated by a space, and pushes one event per name.
- edited: `lib/inline-cta.ts` (`freeToolCtaAttrs`), `components/tools/CalculatorShared.tsx`, the four tool pages — `free_tool_cta_click { tool_name: gratuity | notice | leave | resignation, cta: build | check }` on the CV links under each tool and in "related tools" (which also keep their `cta_click` with the same `cta_id`, so that history is unbroken) and on the three "Check your CV" links (which fired nothing before; the resignation page has none).
- edited: `lib/analytics.ts` — ten keys added to `PARAM_KEYS`, the same ten as the app. `package.json` — `test:analytics` (the page-address tests), added to `npm test`.
**Notes / risks / follow-up:** nothing reaches GA4 until the Tag Manager version with the new trigger, tag and variables is published. When it is, GA4's "page changes based on browser history events" is switched off in the stream (otherwise each in-site navigation is counted twice, once with the raw address). The dictionary of events is `docs/analytics-events.md` in the app repo. Checked on a production build in a browser: the first push is the clean address (a made-up `name=` and `foo=` in the query and the fragment are gone, `utm_source` stays), a click on a tool's CV link pushes `cta_click` and `free_tool_cta_click`, and a navigation pushes `mmcv_route_change` with the previous clean address as referrer. tsc clean, lint at 2, `npm test` passes, `npm run build` passes.
**Suggested commit:** feat(analytics): clean page address for analytics, free_tool_cta_click on the four free tools

## [2026-12-08 06:50] Privacy: "Describe yourself in your own words" (goes live with the app's switch)

**Goal:** the owner approved this wording on 8 Dec ("Yes, switch it on"). The builder gains a way to start a CV from a few typed sentences (app repo, `/api/describe`, behind `NEXT_PUBLIC_DESCRIBE_CV`). It is a new feature that sends typed text to the AI provider, so the policy names it in the same release as the switch.
**Files:**
- edited: `app/privacy/page.tsx` — a new paragraph under "AI features", in the owner's approved words: the typed text goes to the AI provider to draft the CV; email addresses, phone numbers and links are removed in the browser first; neither the text nor the draft is stored; the draft is saved in the browser only when the person adds it to their CV. The comment block of verified facts gains the feature. `LAST_UPDATED` is 8 December 2026.
**Notes / risks / follow-up:** this site cannot see the app's switch. **Merge to `main` only together with the app's release** (app PR #66); if the feature is switched off for good, the paragraph goes in the same release. First opened as PR #57 from its own branch while `staging` held the "what people liked most" change; that change was released meanwhile (PR #56), so #57 was closed unmerged and this goes from `staging` as usual. tsc clean, lint within the limit, `npm run build` passes.
**Suggested commit:** docs(privacy): name "Describe yourself in your own words" under AI features

## [2026-12-08 06:40] Released: "What they liked most" and the privacy page for tapped reasons

**Goal:** release the entry of 05:44 below together with the app.
**Files:**
- edited: this file only.
**Notes / risks / follow-up:** PR #56 (`staging` to `main`, 4cb40f7) merged a few minutes before app PR #65, so the privacy page was live before the app stored a tapped reason. Checked on production: the privacy page says 8 December 2026 and describes the reasons; the home page still shows 30 ratings, 4.4, with its `aggregateRating`; "What they liked most" is not shown yet and appears by itself once 10 people who rated 4 or 5 have tapped a reason.
**Suggested commit:** docs: the ratings release is live

## [2026-12-08 05:44] Home page: "What they liked most" under the rating; privacy page describes the tapped reasons

**Goal:** the owner's request of 8 Dec to make reviews tap-only and to show them. The app now asks, after a rating of 4 or 5, what the person liked, as chips to tap (app repo, same date). This shows the answers on the home page and tells people what is stored.
**Files:**
- edited: `components/home/RatingsProof.tsx` — five stars filled to the average above the heading; a card "What they liked most" with the four most tapped reasons as percentages of the people who rated 4 or 5 and said why, and a line saying exactly that. Not shown before 10 such answers (`LIKED_MIN`). `liked` / `likedFrom` are optional in the summary, so the block is simply absent until the app release that sends them. `RATINGS_SUMMARY_URL` lets a local build read a local app; it is set nowhere else.
- edited: `app/privacy/page.tsx` — "Ratings and quotes" now says: one tap on a face, then optional taps on what you liked or what went wrong; stored are the score, the reasons, the screen, the date and a two-letter country code; reasons of happy ratings are shown as totals; a typed line is shown only with the tick, after we read it, and a line after a lower rating is read only by the team. The short version's line and `LAST_UPDATED` (8 December 2026).
- edited: `CLAUDE.md`.
**Notes / risks / follow-up:** **merge to `main` together with the app release** (the privacy text describes the app's new behaviour; the home page block is harmless on its own). The percentages are counts of real taps: nothing here turns a chip into a sentence nobody wrote, which the "no fabricated proof" rule would forbid. Checked on a production build against a local app with seeded sample ratings: stars, heading and the card render; with no `liked` in the summary the section is as it was. tsc clean, lint 2/2, `npm run build` passes.
**Suggested commit:** feat(home): what people liked most, from tapped reasons; privacy page describes them

## [2026-12-07 23:25] Privacy: optional accounts and saved applications (goes live with the app's sign-in)

**Goal:** the owner approved the privacy wording for Pro accounts on 7 Dec ("Yes, switch it on"). The app gains an optional sign-in by email code that keeps saved applications on the server (app repo, `NEXT_PUBLIC_PRO_ACCOUNTS`). This is the first time CV content is stored on our server for longer than a day, so the policy and every "no account" line on the site change in the same release as the switch.
**Files:**
- edited: `app/privacy/page.tsx` — the short version's first line; "Your CV in the builder" ("You do not need an account…" in place of "There are no accounts"); a new section "Accounts and saved applications" (what is stored, the 6-digit code, the `mmcv_session` cookie, delete account, backups replaced within 30 days, accounts unused for 24 months deleted); one paragraph on the cookie under "Analytics & cookies"; Supabase and Resend in the provider list; "Your rights"; the ATS checker is no longer called "the one feature that stores content server-side"; the comment block of verified facts; `LAST_UPDATED`.
- edited: `app/about/page.tsx`, `components/home/FeatureGrid.tsx` — "no account, no CV database on our side" was about to become untrue for people who sign in. Now: no account needed, and if you sign in only the applications you save are kept in your account.
- edited: `app/free-cv-maker-dubai/page.tsx`, `lib/seo-schema.ts`, `components/home/FinalCTA.tsx`, `components/home/HowItWorks.tsx` — "no account" becomes "no account needed".
**Notes / risks / follow-up:** this site cannot see the app's switch. **Merge to `main` only together with the app's switch-on**; if accounts are ever switched off, the new section stays for as long as any account's data is still stored (switching off also removes "Delete account"), and says how to ask for deletion; it goes only once the tables are empty. "Within 30 days" for backups is the longest period any Supabase plan keeps them; the project is on the free plan (checked 7 Dec), which keeps none, so the sentence holds with room. The 24-month rule is `ACCOUNT_LIMITS.unusedDays` in the app's `lib/account/shared.ts`: change the two together. Blog posts that say "no account required" are still true and were left alone. tsc clean, lint 2/2, `npm run build` passes.
**Suggested commit:** docs(privacy): optional accounts and saved applications; "no account" lines say "no account needed"

## [2026-12-07 23:14] Blog blockquotes: the template no longer adds its own quote marks

**Goal:** the owner asked for it ("Yes, fix them", 7 Dec): quotations in posts showed doubled quote marks, logged as "Seen, not fixed" in the 22:10 entry below.
**Files:**
- edited: app/blog/[slug]/page.tsx — two classes added to the article's `prose` wrapper: `[&_blockquote_p]:before:content-none` and `[&_blockquote_p]:after:content-none`. The Tailwind typography plugin puts an opening mark before the first paragraph of every blockquote and a closing mark after the last one. Posts that quote someone type their own marks, so those showed two pairs.
**Notes / risks / follow-up:**
- **What changes on the page.** The blog has 41 blockquotes in 12 posts. 8 have typed marks (the three quotations in why-cv-ignored-dubai, and sample summaries in career-change-cv-uae, cv-for-freshers-uae, cv-format-uae-2026 and expat-cv-uae-guide): they now show one pair. The other 33 have no typed marks (CV entries, the cover letter template, the "Note:" / "Warning:" / "Critical tip:" callouts, the sample summaries in professional-summary-examples-uae-cv): the plugin used to wrap them in marks, and now they have none.
- **Rule for new posts:** the template adds no quote marks. A blockquote that quotes a person needs its marks typed in the MDX, with the speaker named beside it.
- The italic type, the green rule on the left and the tinted background are unchanged. No other page uses `prose`.
- No content file changed, so no seo-reviewer run. Quote marks typed in the MDX are part of the page text; the plugin's marks were CSS only and never were.
- Checked before the push: `npm run build` and `npm run lint` pass (the two existing warnings), and the built CSS carries the rule (`blockquote p:before`, `blockquote p:after` → `content: none`), which outranks the plugin's. The staging preview at 93f4c77 showed the fault (computed `::before` = `open-quote`). The look on the staging preview after this commit is recorded in the release PR.
**Suggested commit:** fix(blog): stop the typography plugin adding quote marks to blockquotes

## [2026-12-07 22:10] Khaleej Times recruiter article: sector list credited to the right person, two cut-off quotes fixed

**Goal:** the owner asked for the check ("Yes, check it", 7 Dec): the sector list in uae-hiring-season-september credited to Khaleej Times, logged as not checked in the 21:00 entry below. The same article is the source of four quotes in why-cv-ignored-dubai, so those were checked too.
**Files:**
- edited: content/blog/why-cv-ignored-dubai.mdx
  - **Sector list, body:** "Nigam named the sectors still generating demand" → "Shahdadpuri named…". The article credits the list to Mahesh Shahdadpuri (TASC Outsourcing), not Avinav Nigam (TERN Group).
  - **FAQ "Which sectors are still hiring in the UAE?"** (frontmatter and body, identical): "Recruiters named…" → "Mahesh Shahdadpuri, group chairman of TASC Outsourcing, told Khaleej Times in August 2026 that…". One person said it.
  - **"What Still Works":** "Two things recruiters consistently flagged as still effective" → "Two of the things Shahdadpuri recommended". "Referrals" → "Networking" (the article says networking; it does not mention referrals), and the referral sentence now reads as our own advice. "Quantified achievements" → "Measurable achievements" (his words). The lines "UAE hiring remains relationship-driven" and "skips the queue entirely" are gone.
  - **Shahdadpuri's "same CV" quote:** our blockquote stopped at "because they are competing." and closed the quotation there. The article's sentence goes on. It is now a two-word quote ("often struggle") with the rest paraphrased. The lead-in "identified the behaviour that most reliably produces silence" → "described a behaviour that often ends in silence"; he ranked nothing.
  - **Nigam's "algorithm" quote:** the article's sentence continues after "better at the job". The quote now ends with an ellipsis.
  - "In an interview with *Khaleej Times*" → "in *Khaleej Times*". The article does not call itself an interview.
  - **One person written as several** (found by the reviewer):
    - Excerpt: "UAE recruiters went on the record" → "One UAE recruiter put it on the record".
    - Intro: "several UAE recruiters" → "two UAE recruiters".
    - H2 "The Filtering Problem UAE Recruiters Acknowledge" → "…One UAE Recruiter Acknowledged". The heading's anchor changes; nothing in the repo links to it.
    - "A market already running at 2,000 per role" → "a market where one recruiter describes 2,000 applications for a role".
    - FAQ "Why is my CV being ignored…" (frontmatter and body): "UAE recruiters reported… around 200… about 2,000… Most CVs are never opened by a human" → names Nigam and Khaleej Times; "Many CVs are filtered before a person reads them".
    - FAQ "Should I apply to 100 jobs…" (frontmatter and body): "UAE recruiters specifically flagged the mass-send approach as a losing strategy… reliably outperform" → names Shahdadpuri; "a better use of the same time".
    - FAQ "Do UAE recruiters admit…" (frontmatter and body): "Some do." → "At least one has, on the record."
    - FAQ "Which sectors…": the unsourced "across a shrinking pool" is gone.
  - "UAE hiring turned positive again in July 2026" → "Companies in S&P Global's UAE survey were hiring again in July 2026" (the rule from the 17:00 entry).
  - **Sources line:** links the article; "recruiter interviews" → "recruiter comments".
- edited: content/blog/ai-skills-on-cv-uae.mdx — link text "the reality of UAE hiring in 2026" (for the 2,000 figure) → "the figure one UAE recruiter gave in 2026".
- edited: content/blog/cv-format-uae-2026.mdx, content/blog/how-to-get-a-job-in-dubai-2026.mdx — Nigam "told *Khaleej Times*" → "said in *Khaleej Times*". The article uses "told Khaleej Times" only for Shahdadpuri.
- edited: content/blog/uae-hiring-season-september.mdx
  - **"Where to Aim":** "The sectors UAE recruiters flagged as still generating demand in mid-2026 were…" → "In *Khaleej Times* on 7 August 2026, Mahesh Shahdadpuri, group chairman of TASC Outsourcing, named the sectors still generating demand:…".
  - **Sources line:** links the article.
- `dateModified` not set on either post: these are corrections.
**Sources checked:** Khaleej Times, "UAE job search 2026: Recruiters explain why CVs are getting ignored", Hind Aldah, 7 Aug 2026 (https://www.khaleejtimes.com/business/uae-job-search-2026-recruiters-explain-why-cvs-are-getting-ignored; the /life-and-living/ address redirects there), read on 7 Dec. Confirmed: the date; the seven sectors (the article adds roles in consulting, compliance, cybersecurity and data analytics); Nigam's "200 applications… 2,000" quote and Shahdadpuri's "lack of alignment" quote, both exact. Only two people are quoted in the article.
**Review:** seo-reviewer, one pass on the first set of fixes. No BLOCKER; nine SHOULD FIX, all the same fault (one recruiter written as several, or his figure written as a market fact), all applied. One replacement was shortened: the reviewer's "particularly in a market that runs on relationships" is not in the article, so it was left out. Optional items applied: the canonical article link, the ellipsis character, the H2, the networking and July lines, "said in" for Nigam. Not reviewed again after these edits.
**Source corrections (do not reintroduce):**
- The sector list is Shahdadpuri's, as paraphrased by the reporter. Not Nigam's, and not "recruiters" in the plural.
- The article quotes two people. "200 applications… 2,000" is one recruiter's illustration, not measured data: name him, and do not write "UAE recruiters reported".
- Do not close a quotation where the speaker's sentence carries on. Use an ellipsis or paraphrase the rest.
- The article says networking, not referrals.
**Seen, not fixed:**
- Blockquotes render with doubled quote marks: the typography CSS adds its own marks and the posts type them too. A fix belongs in app/globals.css and needs a look in the browser. It affects every post with a quoted blockquote.

## [2026-12-07 21:00] Blog clean-up: "ATS CV checker" link text, hiring-season post's leftover lines

**Goal:** the owner asked for it ("Yes, clean up", 7 Dec): the items logged as "Seen, not fixed" in the 10:45 entry below.
**Files:**
- edited: 20 posts in content/blog/ (21 links) — link text "ATS resume checker" / "ATS Resume Checker" → "ATS CV checker" / "ATS CV Checker". The tool page has been "Free ATS CV Checker" since 10 Aug (see the comment above `metadata` in app/resume-checker/page.tsx). No URL changed; the route is still /resume-checker. The 10:45 entry counted 17 links; a wider search found 21.
- edited: components/seo/CareerToolLinks.tsx — the same label on the tool card ("ATS Resume Checker" → "ATS CV Checker"). It shows on the home page, /free-cv-maker-dubai and /jd-match.
- edited: content/blog/uae-hiring-season-september.mdx
  - **Excerpt:** now "Companies in S&P Global's UAE survey were hiring again in July 2026, after June showed the steepest fall in staffing in nearly six years. September shortlists are often built in August…". The old first sentence stated the survey reading as a national fact, and "get built" was flat.
  - **"The Honest Caveat":** "Companies are hiring again because current orders demand it, not because they feel optimistic about 2027" → "The companies surveyed are hiring again because current demand calls for it, not because they feel optimistic about the year ahead".
  - **FAQ "Are UAE employers confident about hiring for the rest of 2026?"** (frontmatter and body, identical): the answer now names S&P Global's UAE PMI survey for July 2026 as the source of the 7% figure, and says "companies in the survey were adding staff again" where it said "hiring resumed".
  - **Intro:** "July and August are slow. Decision-makers travel… the postings appear all at once." → "July and August are usually slow. Decision-makers are often away… the postings pick up."
  - **"What the July 2026 Data Showed":** the blockquote is gone. It had no speaker, and it was not S&P Global's sentence: it is word for word a sentence from Gulf News's report of 5 Aug 2026. The finding is now in our own words, attributed to S&P Global's UAE PMI release for July 2026. "June was the worst month for UAE headcount in almost six years" is gone too (a survey reading stated as a headcount fact). "A sharp reversal" → "a reversal" (the release gives no size for July's rise). "New orders hit a five-month high" → "new order growth reached a five-month high" (the release measures the rate). The staff-costs sentence was also Gulf News's wording and is reworded. "The first concrete evidence that the conditions producing that silence have started to lift" → "an early sign in the survey that conditions have started to lift".
  - **"Where to Aim":** "a market that is expanding in some corners and still contracting in others" → "a market where demand is uneven". The release has no sector breakdown.
  - **"The Bottom Line":** "UAE hiring turned positive in July 2026 after a genuinely difficult quarter, and September is when that shows up as advertised roles" → "Companies in S&P Global's UAE survey were adding staff again in July 2026, after a difficult second quarter, and September is when that is likely to show up…". "Are the ones whose CV was finished in August" → "are usually the ones".
  - **FAQ "Did UAE hiring actually recover in 2026?"** (frontmatter and body, identical): the employment clause was a near-copy of the same Gulf News sentence; reworded.
  - **Sources line:** now links the S&P Global release.
  - `dateModified` still unset, for the reason in the 10:45 entry.
- edited: content/blog/ats-cv-checklist-uae.mdx, content/blog/mohre-cv-format-uae.mdx — the checker runs "in about a minute", not "about 30 seconds". The tool page and the tool card both say about a minute.
- edited: public/llms.txt — the same link text, "ATS CV Checker".
- edited: content/blog/cv-for-freshers-uae.mdx — two `faqs:` answers did not match the visible FAQ (found by the reviewer, already so before this change):
  - "How long should a fresh-graduate CV be in the UAE?": frontmatter and body now both read "One page. A two-page CV with little experience works against you: the extra page adds length, not evidence." Both had "Recruiters spend only seconds on a first-pass fresher scan", a seconds-per-CV claim without the number, inside `faqs:`.
  - "Do I need a photo on a fresher CV?": the frontmatter now copies the body's wording.
- edited: this file — the 28 Nov leave-salary entry's last note now says it is live.
**Sources checked:** S&P Global UAE PMI news release, July 2026, embargoed until 5 August 2026 (https://www.pmi.spglobal.com/Public/Home/PressRelease/9d1c22fb87b548b293f676f03c72b890), read in full on 7 Dec. It supports every figure in the post: 52.7 from 50.8, highest in four months; new order growth at a five-month high; export work up for the first time since March; workforce levels up in July after June's steepest reduction in nearly six years, with firms citing stronger demand; confidence down for a third month to its lowest since March, 7% of firms expecting higher output; staff costs up at the fastest pace since February, only marginally; Dubai 51.7 from 50.7. Gulf News and Khaleej Times (both 5 Aug 2026) were read to trace the quoted sentence. Not checked: the sector list credited to Khaleej Times, 7 Aug 2026.
**Review:** seo-reviewer, two passes. First pass: no BLOCKER from this change; six SHOULD FIX (the excerpt, "sharp reversal", the "second quarter" lines, the "contracting in others" line, the checker's "30 seconds", llms.txt), all applied. The "second quarter" wording was kept, because the release's comment section calls Q2 heavily disrupted. It also found the cv-for-freshers-uae FAQ mismatch, which was there before this change. Second pass: no BLOCKER; one SHOULD FIX (the confidence FAQ carried a figure with no source), applied with the reviewer's wording, and two optional lines of the same kind, also applied. Not reviewed a third time after those last edits. Optional items not applied: name the survey and year inside the bolded confidence extract in "The Honest Caveat"; say "modestly" for the export rise; credit *Khaleej Times* inside the sector sentence once that article is checked.
**Source corrections (do not reintroduce):**
- No blockquote without a named speaker or publication. Do not present a news outlet's sentence as S&P Global's.
- A PMI reading is what surveyed companies reported. Do not write it as a fact about all UAE hiring or headcount, least of all in `faqs:`.
- The checker takes "about a minute". Do not write "30 seconds".
- No "recruiters spend only seconds", with or without a number.
- "ATS CV checker" in link text and labels. "Resume" stays only in the /resume-checker URL and where a post is explaining the word.
**Seen, not fixed:**
- The time-bound lines in uae-hiring-season-september ("about four weeks left", "before September") are for the August refresh.
- 19 posts have "2026" in the title. Plan the January title refresh across all of them, not only the two named earlier.
**Suggested commit:** content(blog): "ATS CV checker" link text site-wide; hiring-season post's unattributed quote reworded from the S&P Global release

## [2026-12-07 16:40] Home page: a way in to the application pack

**Goal:** the owner asked for it ("Yes, add it", 7 Dec). The application pack (a CV reworded for a pasted job ad, then the cover letter and the recruiter message) lives on the app's JD Match and is the product he wants to sell. Its only ways in were the row after a download and JD Match itself, and nobody had prepared a pack from the first 50 people who downloaded a CV on 5 and 6 Dec. The home page is the most visited page and did not mention it.
**Files:**
- created: components/home/ApplyToJob.tsx — one card after "How it works": heading "Applying to a specific job? Tailor your CV to the ad.", what the tool does, the three things a person leaves with, one button ("Tailor my CV to a job ad" → `https://app.makemycv.ae/jd-match`), and a last line that says a CV is needed first and what tailoring sends, with a link to /privacy.
- edited: app/page.tsx — renders `<ApplyToJob />` between `<HowItWorks />` and `<RatingsProof />`.
- edited: components/home/FeatureGrid.tsx — the list of AI helpers in "Your CV stays on your device." now names CV tailoring. It read as a full list and left out the one that sends the most.
**Notes / risks / follow-up:**
- **Copy rules (also in the component's comment):** no price, no "free" and no "Pro" in this section, because the pack's price is a question the app is still asking. Every sentence describes what the app does today ("never adds a figure, tool, licence or employer" is the app's `lib/tailor/guards.ts`; "keep or skip each one" is the plan card). The disclosure line mirrors the app's `lib/tailor/disclosure.ts` and the "AI features" section of /privacy: change all three together.
- **If the pack is switched off in the app (`NEXT_PUBLIC_APPLICATION_PACK`), remove `<ApplyToJob />` in the same release.** The site cannot see that switch.
- A visitor with no CV in the browser lands on the app's "First, you'll need a CV to match" screen, which has the build and import buttons. The card says so ("You need a CV in the builder first").
- Analytics: the button is `cta_click` with `cta_id=home_pack_tailor_cv`, `cta_location=apply_to_job`, through the existing [data-event] dispatcher. No new event name, so nothing to add in GTM. The dispatcher only renders with a GTM id, so the click can be checked on production only.
- The home page's FAQ, title, description and structured data are unchanged.
- Checked locally on a production build at desktop and 375px width: no sideways scroll, button 56px high. Not checked: a real phone, Safari, Firefox.
**Suggested commit:** feat(home): a way in to the application pack after "How it works"

## [2026-12-07 10:45] uae-hiring-season-september: "strongest months" ranking hedged, two more flat lines softened

**Goal:** the owner asked for it ("Yes, hedge it", 7 Dec): the line logged as "Seen, not fixed" in the entry below.
**Files:**
- edited: content/blog/uae-hiring-season-september.mdx
  - **FAQ "What is the best time to apply for jobs in Dubai?"** (frontmatter and body, identical): "September and October are the strongest months, followed by January" had no source. The answer now says hiring in Dubai and the wider UAE often picks up from September to November and again from January to March, that we have not found a published figure that ranks the months, that July and August are usually slower, and to have the CV finished before each window opens. The windows and reasons match how-to-get-a-job-in-dubai-2026 ("Timing matters").
  - **FAQ "Is it worth applying for UAE jobs in August?"** (frontmatter and body, identical): "roles being scoped in August are the ones that get advertised and filled in September" → "roles scoped in August are often the ones advertised in September". "Filled in September" implied a hiring duration, which the 6 Dec entry rules out.
  - **Week 4:** "Referrals remain the highest-conversion route into UAE hiring by a wide margin." → "Many UAE roles are filled through referrals." Unsourced superlative; the new wording matches the Dubai guide's FAQ.
  - `dateModified` left unset on purpose. These are corrections that withdraw claims, not a refresh, and the field drives the visible "Updated" line above a body that still says "about four weeks left" before September. Set it at the August refresh.
**Sources checked:** none new. No source for a month ranking was found, which is why the claim was withdrawn.
**Review:** seo-reviewer, two passes. First pass: no BLOCKER; one SHOULD FIX on the changed answer (the closing advice fitted only the September window) and one NICE (name Dubai in the answer), both applied; two pre-existing SHOULD FIX items (the August FAQ and the referral line), also applied. Second pass: passes, no BLOCKER or SHOULD FIX. Two optional NICE items not applied: "often" appears twice in the August answer, and the Week 4 referral sentence could be joined to the one before it.
**Source corrections (do not reintroduce):**
- No ranking of hiring months without a source.
- No "advertised and filled in September": it implies a hiring duration.
- No "highest-conversion" or other superlative about referrals without a source.
**Seen, not fixed (pre-existing, uae-hiring-season-september):**
- Line 28 "July and August are slow." and the excerpt's "September shortlists get built in August" are flat beside the hedged FAQ.
- Lines 40 and 42: the employment sentence is formatted as a quotation with no speaker; confirm it is verbatim from the S&P Global release or drop the quote mark. "June was the worst month for UAE headcount in almost six years" restates a survey reading as a headcount fact.
- Line 61 link text "ATS Resume Checker": the tool page has been "ATS CV Checker" since 10 Aug, and 17 post links across the blog still say "resume checker". One site-wide item.
- The time-bound lines ("about four weeks left", "before September") are for the August refresh.
**Suggested commit:** content(blog): hedge the hiring-months ranking and two flat lines in the hiring-season post

## [2026-12-06 01:20] how-to-get-a-job-in-dubai-2026: unsourced timelines removed, jobseeker visa paragraph corrected

**Goal:** the owner asked for it ("Yes, fix them", 6 Dec): the three loose lines logged as "Seen, not fixed" in the FAQ entry below.
**Files:**
- edited: content/blog/how-to-get-a-job-in-dubai-2026.mdx
  - **Step 5 visa heading and paragraph:** heading renamed "Jobseeker Visit Visa", the name u.ae uses; the text notes ICP calls it the job exploration visa. The paragraph now gives:
    - entry without a sponsor or host, one trip, 60/90/120 days;
    - eligibility: a bachelor's degree or equivalent, plus either MOHRE skill level 1–3 or a top-500 university graduate from the last two years;
    - a refundable financial guarantee (claimed back by a refund request), and ICP's health-insurance condition;
    - where to apply: ICP, or GDRFA Dubai.
    The old text missed the skill-level and top-500 conditions.
  - **Step 8:**
    - "the administrative process moves relatively quickly by global standards" → "your employer starts the visa paperwork".
    - The "2 to 4 weeks" timeline and the "significantly more efficient with recent digital transformation" line → "There is no fixed timeline", plus advice to ask the employer's PRO.
    - "Delays in attestation are the single most common reason for delayed start dates" → "If your attestation is not ready when your employer needs it, your visa and your start date wait for it."
  - **"How Long Does It Take":**
    - Removed "2 to 6 months", "4 to 8 weeks", "3 to 6 months" and "Most candidates give up after 4 to 6 weeks". The section now says we have not found a reliable published figure and lists what speeds a search up.
    - Hedged the hiring-season paragraph and linked it to /blog/uae-hiring-season-september#what-the-july-2026-data-showed.
    - Summer narrowed to "especially July and August", to match that post.
  - **Common Mistakes, visa status:** "This is the most common reason for immediate rejection in the UAE" → "It is one of the first things UAE recruiters look for."
- edited: content/blog/uae-hiring-season-september.mdx, the FAQ "How long does it take to get hired in the UAE?" in both the frontmatter and the body. "Commonly four to ten weeks from application to offer…" was unsourced, and the Dubai guide now links here, so the answer was replaced: we have not found a reliable published figure for how long it takes to get hired in the UAE; it depends on the role, the employer and the visa steps after an offer. `dateModified` was left alone, as with the other small corrections on 5 Dec.
**Sources checked (6 Dec):**
- u.ae "Jobseeker visit visa", updated 28 Sep 2026: eligibility, one trip, 60/90/120 days, financial guarantee, GDRFAD and ICP services.
- ICP "Issuance of a Job Exploration Visa – 60 Days": no host needed, UAE health insurance, guarantee refundable on request, AED 1,000 guarantee for the 60-day visa.
**Review:** seo-reviewer, two passes.
- First pass: one BLOCKER, the guarantee refund wording ("ICP refunds" overstated "can be refunded by submitting a refund request"), plus five SHOULD FIX and four NICE items. All were applied.
- Second pass: one SHOULD FIX (say what the missing figure measures), applied.
**Source corrections (do not reintroduce):**
- No job-search or visa-processing durations without a source.
- No "most common reason" superlatives.
- The jobseeker visa has skill-level and top-500 conditions, not only a degree.
**Seen, not fixed:** uae-hiring-season-september still says flatly "September and October are the strongest months, followed by January" (FAQ and body). Hedge it at its next refresh.
**Suggested commit:** content(blog): remove unsourced timelines and correct the jobseeker visa paragraph

## [2026-12-06 00:40] how-to-get-a-job-in-dubai-2026: FAQ section added (6 entries)

**Goal:** the owner asked for it ("add the FAQ section to the job-in-Dubai post", 6 Dec). CLAUDE.md step 4 requires an FAQ section on every post, and this featured guide had none.
**Files:**
- edited: content/blog/how-to-get-a-job-in-dubai-2026.mdx
  - Added a `faqs:` frontmatter array and a matching "## Frequently Asked Questions" section, placed after "Common Mistakes" and before the closing section. The six questions: getting a job from abroad; which job sites; a visit visa; paying a recruitment agency; probation length; what to check in a job offer. The questions and answers are identical in the frontmatter and the body (FAQPage JSON-LD).
  - `dateModified` "2026-12-05" → "2026-12-06". The footer already says December 2026.
  - Step 5 warning and the "Paying agencies" mistake line narrowed so they agree with the new fees answer. The old wording called any request for money for "a job or visa" a scam. That caught visit and jobseeker visa fees, and it contradicted the Nepal post, where licensed agencies may legally charge the worker up to NPR 10,000.
**Sources checked (6 Dec):**
- Federal Decree-Law No. 33 of 2021 on uaelegislation.gov.ae:
  - Art. 6(1): no work without a work permit.
  - Art. 6(3): recruiters need a MOHRE licence.
  - Art. 6(4): an employer may not charge the worker recruitment and employment fees and costs, directly or indirectly.
  - Art. 9: probation (checked 5 Dec).
  - Art. 51: gratuity (checked 5 Dec).
- ICP and u.ae: the jobseeker visit visa is issued for 60, 90 or 120 days, with eligibility conditions.
**Review:** seo-reviewer, two passes.
- First pass: one BLOCKER and three SHOULD FIX items, all applied.
  - BLOCKER: the fees answer stretched Art. 6(4), which binds employers, to every agency and every visa.
  - SHOULD FIX: the gratuity question copied the lead FAQ question of /gratuity-calculator, so it became "What should I check in a Dubai job offer?"
  - SHOULD FIX: "What do I need on my CV…" overlapped the CV-making posts, so it became "How can I get a job in Dubai from abroad?"
  - SHOULD FIX: FAQ 3 now names the law in full.
- Second pass: clean. Skipped NICE item: listing the jobseeker visa conditions. The u.ae and ICP pages differ, and the conditions change.
**Source corrections (do not reintroduce):**
- Do not write "any agency that asks for money is a scam", and do not include visas in general. The UAE rule binds the employer, and some home countries allow a capped agency fee.
- Do not reuse a calculator page's FAQ question in a blog FAQ.
**Seen, not fixed:**
- "How Long Does It Take" still gives unsourced timelines ("2 to 6 months", "4 to 8 weeks", "Most candidates give up after 4 to 6 weeks"), so they were kept out of the FAQ.
- Step 8's "single most common reason for delayed start dates" is unsourced.
- Step 5's jobseeker visa paragraph leaves out the skill-level and top-500-graduate conditions.
**Suggested commit:** content(blog): add FAQ section to how-to-get-a-job-in-dubai-2026

## [2026-12-05 19:20] how-to-get-a-job-in-dubai-2026: dateModified set to 2026-12-05

**Goal:** the owner asked for it ("update dateModified on that post", 5 Dec), after a day of corrections to this post: the 7-seconds link, the LinkedIn 90% line, the application-volume and referral figures, the salary-share line, and the probation, annual-leave and gratuity lines (legal advice).
**Files:**
- edited: content/blog/how-to-get-a-job-in-dubai-2026.mdx: `dateModified` "2026-08-11" → "2026-12-05", and the footer "Last updated: August 2026" → "December 2026" to match. `date` is unchanged.
- edited: same file: removed the "how to get a job in dubai 2025" tag. Tags render as visible chips and feed the keywords meta and article:tag, so a 2025 chip under "Updated 5 December 2026" read as stale (seo-reviewer SHOULD FIX).
**Notes:** the Article JSON-LD `dateModified`, the og:modified_time, the "Updated" line under the title and the sitemap `lastmod` (app/sitemap.ts) all read this field. Still open: the post has no FAQ section, and its "…for 2026" title will need a 2027 refresh in January.

## [2026-12-05 19:00] how-to-get-a-job-in-dubai-2026: annual-leave and gratuity lines aligned with the calculators

**Goal:** the owner asked to fix the two Step 7 lines that were looser than the site's calculators ("Yes, fix them", 5 Dec).
**Files:**
- edited: content/blog/how-to-get-a-job-in-dubai-2026.mdx, Step 7.
  - Annual leave: "30 calendar days per year after one year of service. During probation, leave accrues but may not be available to take." → 30 calendar days for each year of service (Article 29). Once past six months, 2 days for every month of service so far (16 days at eight months, the calculator's own example). No statutory entitlement before six months, so any leave then is the employer's call. Linked to /annual-leave-calculator (first link to it from this post).
  - Gratuity: added the two-year basic-salary cap, and that in DIFC employers pay into a workplace savings scheme (usually DEWS) instead and ADGM has its own employment regulations. Same as the gratuity calculator's FAQ. Dropped the repeated "based on your basic salary only", since the Step 7 basic-salary line already says it.
  - Basic-salary line (committed earlier today): "any payout for unused leave" → "the payout for any leave you have not taken by the time you leave". Under Cabinet Resolution No. 1 of 2022, Article 19, only end-of-service leave pay uses basic wage; leave cashed in during employment uses the full wage, as the annual-leave calculator says.
**Review:** seo-reviewer pass on 5 Dec: no blockers; both SHOULD FIX items (the leave-accrual wording could be read as months 7–12 only; the basic-salary line's leave payout was too broad) and the gratuity NICE wording applied.
  - `dateModified` left alone, as with today's other corrections to this post (owner's call).
**Source corrections (do not reintroduce):** annual leave does not "accrue during probation" in the statutory sense; nothing is due before six months. Gratuity has a two-year cap, and DIFC and ADGM fall outside the Decree-Law 33/2021 gratuity rules.

## [2026-12-05 18:40] how-to-get-a-job-in-dubai-2026: probation notice line corrected

**Goal:** the owner asked to fix the wrong probation line ("Yes, fix it", 5 Dec). It contradicted the site's own notice-period calculator.
**Files:**
- edited: content/blog/how-to-get-a-job-in-dubai-2026.mdx, Step 7 "Probation period".
  - Before: "is typically six months. During probation, either party can terminate the contract with a 14-day notice period."
  - After: probation can last up to six months under Article 9 of Federal Decree-Law No. 33 of 2021, cited in the first sentence. The employer gives 14 days' written notice. An employee resigning gives one month's notice to join another UAE employer, or 14 days to leave the UAE. The notice-period calculator is linked.
  - `dateModified` left alone: a one-line correction, not a refresh. The reviewer noted that bumping it would be defensible after today's corrections; that's the owner's call.
**Review:** seo-reviewer pass on 5 Dec: accurate and consistent with the notice-period calculator, no blockers, no SHOULD FIX. Its wording suggestion was applied (law cited up front, paragraph trimmed).
**Source corrections (do not reintroduce):** "either party… 14-day notice" during probation is wrong, and so is "typically six months" (six months is the maximum). Checked on 5 Dec against the law text on uaelegislation.gov.ae (legislation 1541) and u.ae's private-sector employment-contract page. The law says "one month" for a worker moving employer; the calculator's "30 days" is the same rule.
**Still loose, not fixed (same post, Step 7):** "During probation, leave accrues but may not be available to take" (the annual-leave calculator: no statutory leave before six months, then two days a month); the gratuity paragraph has no two-year cap and no DIFC/ADGM note.

## [2026-12-05 18:15] Salary-share, "200+ countries" and "200 nationalities" figures removed (three posts)

**Goal:** the owner asked to fix the last two unsourced lines in how-to-get-a-job-in-dubai-2026 ("Yes, fix them", 5 Dec), then the "200 nationalities" lines in two other posts ("fix the 200 nationalities lines too").
**Files:**
- edited: content/blog/how-to-get-a-job-in-dubai-2026.mdx
  - intro: "a quality of life that draws talent from 200+ countries" → "…draws international talent".
  - Step 7: "Basic salary is the foundation — but it is often only 60% of your total package. The rest comes from allowances." → no figure. Basic pay is "often well below the total", and readers are told to compare the basic figure across offers, because gratuity (linked to /gratuity-calculator) and any payout for unused leave are calculated on it (Federal Decree-Law No. 33 of 2021, as the calculators already say).
- edited: content/blog/cv-format-uae-2026.mdx, "Volume is high": "Dubai alone has over 200 nationalities competing for roles… a single job post… can attract a large number of applications" → "Dubai draws job seekers from all over the world, and job portals such as Bayt and Naukrigulf make applying quick", plus the attributed TERN Group figure (Khaleej Times, Aug 2026: 200 applications now 2,000), linked to why-cv-ignored-dubai. That sentence now appears in three posts; don't add more copies.
- edited: content/blog/dubai-cv-vs-abu-dhabi-cv.mdx: "Over 200 nationalities work across the emirate, concentrated in free zones like…" → "Many employers are based in free zones such as…". The old "concentrated in" suggested most workers are in free zones, which nothing supports.
**Review:** seo-reviewer, two passes on 5 Dec: no blockers. Applied its SHOULD FIX (the gratuity sentence repeated the gratuity paragraph below it) and its NICE wording on all three posts.
- `dateModified` left alone on all three: sentence fixes, not refreshes.
**Source corrections (do not reintroduce):** "200+ countries", "over 200 nationalities" and "basic salary is often only 60% of your total package" had no source anywhere in the repo. The calculators' salary hint ("commonly 35–60% of gross") is the site's only wording on the basic share.
**Seen, not fixed (how-to-get-a-job-in-dubai-2026, Step 7):** the probation line is WRONG. It says "either party can terminate the contract with a 14-day notice period". Under Article 9 of Decree-Law 33/2021, the 14 days apply when the employer ends the contract or the employee leaves the UAE. An employee who resigns to join another UAE employer must give 30 days. The site's notice-period calculator already says this, so the post contradicts it. "Typically six months" should be "up to six months" (the legal maximum). The annual-leave line ("during probation, leave accrues") and the gratuity line (no two-year cap, no DIFC/ADGM note) are looser than the calculators.

## [2026-12-05 17:55] Unsourced application and LinkedIn claims removed (two posts)

**Goal:** the owner asked to fix the other unsourced lines the seo-reviewer found ("Yes, fix them", 5 Dec).
**Files:**
- edited: content/blog/how-to-get-a-job-in-dubai-2026.mdx
  - intro: "Thousands of candidates apply for the same roles daily. LinkedIn job posts in Dubai routinely receive 500 to 800 applications within the first 48 hours. Recruiters are overwhelmed, ATS systems filter aggressively" → the TERN Group figure that why-cv-ignored-dubai already quotes with attribution (Avinav Nigam, Khaleej Times, 7 Aug 2026: a role that used to get 200 applications now gets 2,000), linked to that section. Then: "Recruiters cannot read every application closely, many employers use an ATS to rank applicants".
  - Step 4: "A significant percentage… In some industries, particularly at senior levels, the figure is as high as 60-70%… fighting for a fraction of available opportunities" → "Many jobs in Dubai are filled through referrals and direct outreach rather than portal applications", with no figure and no seniority claim.
  - mistakes list: "leaving the majority of opportunities on the table" → "missing the roles that are filled without ever being advertised".
- edited: content/blog/linkedin-profile-uae-jobs.mdx
  - excerpt and short answer: "Most UAE recruiters source candidates on LinkedIn first" / "most recruiters find candidates on LinkedIn before they ever post a job" → "many UAE recruiters search LinkedIn (for candidates) before, or instead of, posting a job". The excerpt is also shorter (185 characters), so "Dubai and Abu Dhabi" sits nearer the search-result cut-off.
  - "A large share of UAE hiring happens through direct recruiter outreach" → "Many UAE roles are filled through direct recruiter outreach rather than job ads".
  - first FAQ, in frontmatter and body: dropped "it's a primary sourcing channel in the UAE".
  - `dateModified` left alone on both posts: sentence fixes, not refreshes.
**Source corrections (do not reintroduce):** "500 to 800 applications within the first 48 hours", "thousands of candidates… daily", "as high as 60-70%" (referral hires), "the majority of opportunities", and "most recruiters" source on LinkedIn first: none had a source. For application volume, use the attributed TERN Group figure.
**Review:** seo-reviewer pass on 5 Dec: no blockers, no SHOULD FIX; all four NICE wording items applied. It confirmed the TERN Group line matches why-cv-ignored-dubai (who, where, when, figures) and the FAQ answer is identical in frontmatter and body.
**Seen, not fixed (pre-existing, how-to-get-a-job-in-dubai-2026):** basic salary "is often only 60% of your total package" (Step 7: a pay-structure claim, unsourced); "draws talent from 200+ countries" (line 14; the usual framing is nationalities, unsourced); no FAQ section; a stale "2025" tag.

## [2026-12-05 17:35] how-to-get-a-job-in-dubai-2026: unsourced LinkedIn 90% line removed

**Goal:** the owner asked to fix the LinkedIn line ("fix the LinkedIn 90% line too", 5 Dec). The seo-reviewer had flagged it during the 7-seconds retirement.
**Files:**
- edited: content/blog/how-to-get-a-job-in-dubai-2026.mdx, Step 3 > LinkedIn.
  - "Over 90% of Dubai-based recruiters use it as their primary sourcing tool" → "many recruiters search it by job title, skill, and city, and message candidates directly, sometimes before a role is advertised". This is the same claim, in the same hedged wording, as the FAQ in linkedin-profile-uae-jobs.
  - added a link to `/blog/linkedin-profile-uae-jobs`, which this post did not link to before.
  - `dateModified` left alone: a one-line fix, not a refresh.
**Review:** seo-reviewer pass on 5 Dec: no blockers, no SHOULD FIX; its one NICE item (serial comma) applied. Seen, not fixed (pre-existing):
  - in this post: "LinkedIn job posts in Dubai routinely receive 500 to 800 applications within the first 48 hours" (line 16, unsourced); "the majority of opportunities" (line 220); unverified LinkedIn group names (line 102); a stale "2025" tag; no FAQ section.
  - in linkedin-profile-uae-jobs: "Most UAE recruiters source candidates on LinkedIn first" (excerpt) and "most recruiters find candidates on LinkedIn before they ever post a job" (line 24), both unsourced.
**Source corrections (do not reintroduce):** "Over 90% of Dubai-based recruiters use LinkedIn as their primary sourcing tool": the post named no source, none was recorded anywhere in the repo, and no other page uses the figure. The LinkedIn figures that do name a source are in uae-sectors-hiring-2026 and ai-skills-on-cv-uae.

## [2026-12-05 17:10] 7-seconds-thats-it retired, 301 to uae-cv-mistakes

**Goal:** the owner chose option A of `docs/analytics-seo-review-2026-11/2026-12-05-7-seconds-refresh-plan.md` in the parent repo ("Retire and redirect", 5 Dec). The post was built on the "7 seconds" figure, which CLAUDE.md allows only as hero brand copy, never in advice. Its useful content already lives in uae-cv-mistakes, why-cv-ignored-dubai and the ATS checklist.
**Files:**
- deleted: content/blog/7-seconds-thats-it.mdx, public/blog/covers/7-seconds-thats-it.png, public/blog/covers/uae-recruiter-7-seconds.png, public/blog/covers/uae-recruiter-7-seconds.svg (no other file used these covers).
- edited: next.config.ts: 301 `/blog/7-seconds-thats-it` → `/blog/uae-cv-mistakes`, with a comment saying why.
- edited: public/llms.txt: removed the post's line.
- edited: five posts that linked to it now link to `/blog/why-cv-ignored-dubai#the-five-uae-specific-fields-recruiters-check-before-reading-anything-else`, and the unsourced claims around each link are gone:
  - cv-vs-resume-uae: "scan for in the first seconds" → "look for first".
  - dubai-cv-vs-abu-dhabi-cv: dropped "screening hundreds of applications per role" and "in seconds".
  - how-to-get-a-job-in-dubai-2026: dropped "working through hundreds of applications" and "measured in seconds"; "you are out" → "it may not get a second look".
  - how-to-make-cv-for-job-in-uae: dropped "gives your CV a few seconds".
  - professional-summary-examples-uae-cv: dropped "just 7 seconds", "Recruiters scan summaries in under 5 seconds" (line ~129) and "Every recruiter in the UAE can process this in seconds" (line ~153).
  - every link text names fields that the target section actually lists (visa status, notice period, current location, nationality, UAE driving licence). Languages are not among them, so cv-vs-resume-uae now says only "the first two" are.
  - `dateModified` left alone on all five: link and sentence fixes, not refreshes.
**Source corrections (do not reintroduce):** the "7 seconds" figure comes from Ladders' 2018 eye-tracking study (7.4 seconds average first scan; reported by HR Dive, 8 Nov 2018). It measured US recruiters, not UAE ones, so it stays out of advice copy, `faqs:` and link text. The "hundreds of applications per role" and "under 5 seconds" lines had no source at all. The only sourced application count on the site is the TERN Group quote in why-cv-ignored-dubai (Khaleej Times, 7 Aug 2026).
**Review:** seo-reviewer pass on 5 Dec: no blockers; both SHOULD FIX items (link texts in cv-vs-resume-uae and how-to-make-cv-for-job-in-uae) and the three NICE items applied. Seen in passing, not fixed: how-to-get-a-job-in-dubai-2026 says "Over 90% of Dubai-based recruiters use [LinkedIn] as their primary sourcing tool", with no source.
**Notes / risks / follow-up:** after the owner releases staging to main, check the 301 on production. Search Console will then list the old URL under "Page with redirect", which is expected.

## [2026-12-05 17:50] 7-seconds-thats-it: ATS claims aligned

**Goal:** the owner asked to fix the ATS line in this post ("fix the 7-seconds-thats-it ATS line too", 5 Dec). It was the last post naming employers as ATS users.
**Files:**
- edited: content/blog/7-seconds-thats-it.mdx.
  - "Companies like Emirates Group, ADNOC, Noon, Chalhoub Group, and most DIFC-based firms use ATS software to auto-filter applications" → "Many UAE employers, especially larger ones and recruitment agencies, use ATS software to filter applications before a person reads them", linked to the ATS checklist.
  - same section: "the two-stage gauntlet every UAE job application goes through" → "the two stages a UAE job application often goes through".
  - opening: "Most CVs don't even reach a recruiter. They're filtered out silently by an ATS" → "Many CVs never reach a recruiter. An ATS… can filter them out silently".
  - after review, other ATS lines that contradicted the checklist: "you're out before anyone reads a word you wrote" → "it can rank so low that no one reads a word you wrote" (the checklist FAQ: an ATS ranks and filters, it doesn't usually reject on its own); ATS table "Layout: Single or clean two-column" → "Single column"; "Images: None in CV body" → "Photo only in a dedicated header slot" (matches the checklist and this post's own photo section); "fails ATS = zero interviews" → "can rank too low for a person ever to see it". The link now sits on "use ATS software" and points at the checklist's `#do-uae-employers-use-ats` section.
  - `dateModified` left unchanged on purpose: sentence and table corrections, no schema text; the post's premise is undecided.
**Source corrections (do not reintroduce):** Emirates Group, ADNOC, Noon, Chalhoub Group and "most DIFC-based firms" as ATS users; "every UAE job application" goes through an ATS; "Most CVs" filtered out; two-column layouts as ATS-safe; ATS failure as an automatic "zero interviews". No source for any, and the checklist says otherwise.
**Review:** seo-reviewer pass on 5 Dec: no blockers; the SHOULD FIX and two NICE items applied.
**Owner decision needed (not changed):** the post's premise. The US "7 seconds" eye-tracking figure runs through the title, slug, excerpt ("exactly 7 seconds… with a UAE recruiter"), headings and the "7-second test" framing; `CLAUDE.md` allows it only as hero brand copy, never in advice content. Six posts link here. Retire-or-refresh is the decision. Also unsourced or outdated, single-sentence fixes listed by the reviewer and not applied: "300–800 applications" per LinkedIn post; "15+ open roles"; "F-shaped scan pattern"; "photo is generally expected" (contradicts should-cv-have-photo-uae); "approximately 4,000 times"; "Most won't bother"; HAAD (now DOH) and "legal requirement" for attestation; "licence number… won't pass the first filter"; "significantly increase shortlisting rates"; "matter more than job titles"; "Drop it in the comments below" (no comments feature). No FAQ section.

## [2026-12-05 17:30] can-chatgpt-write-cv: ATS line aligned, privacy line and three other claims corrected

**Goal:** the owner asked to fix the last ATS line flagged in this post ("fix the can-chatgpt-write-cv ATS line too", 5 Dec). The seo-reviewer pass on that edit found four older SHOULD FIX problems in the same post; applied per this repo's rule.
**Files:**
- edited: content/blog/can-chatgpt-write-cv.mdx (`dateModified: 2026-12-05`; five corrections incl. an FAQ question):
  - section "4. It outputs text, not a parseable document": "break ATS parsing at UAE banks and DIFC firms. The formatting layer is where most AI-written CVs actually die" → "break ATS parsing. Many UAE employers run CVs through an ATS first, so the formatting layer is where an AI-written CV can fail silently".
  - **privacy:** "It's free, rate-limited, and your CV data never leaves your browser" (said right after describing the AI rewriter) → "Your CV draft stays in your browser; only the text you ask it to improve is sent to our server, and on to our AI provider". The privacy page says AI features send that text "to our server and on to Anthropic"; PLAN.md's honesty rule forbids the old wording.
  - opening: "wording is maybe a third of what gets a CV through UAE screening. The other two-thirds…" → "only one of three things… The other two…".
  - "In other words, the people reading your application are themselves using AI to read it. Regional employers are in no position to object…" (built on a Saudi figure about AI "across HR functions") → "in Saudi Arabia at least, most organisations already use AI somewhere in HR, which leaves them little ground to object…".
  - FAQ "Do employers care if you use ChatGPT for your resume?" → "…for your CV?" (frontmatter and body, identical).
**Source corrections (do not reintroduce):** UAE banks and DIFC firms named as ATS users; "most AI-written CVs" failing at formatting; "CV data never leaves your browser" next to the AI rewriter; "a third / two-thirds" split; the Saudi HR-AI figure presented as UAE/regional readers using AI to read applications.
**Review:** seo-reviewer pass on 5 Dec: no blockers; all four SHOULD FIX applied; one NICE applied (tighter line-82 sentence). Not applied (optional): FAQ "What do UAE employers use AI for in hiring?" opening "More than screening"; "Background verification is tightening across the Gulf" (trend unsourced); "a single Dubai posting draws hundreds of applicants" (l.68); tag "chatgpt resume".
**Notes:** last one found on the site: content/blog/7-seconds-thats-it.mdx (l.36–38) names Emirates Group, ADNOC, Noon, Chalhoub Group and "most DIFC-based firms" as ATS users, unsourced. Not changed (not requested).
**Suggested commit:** fix(blog): can-chatgpt-write-cv no longer names UAE banks and DIFC firms as ATS users

## [2026-12-05 17:10] Checker hero mock-up no longer suggests the checker flags nationality

**Goal:** the hero mock-up on /resume-checker listed "Add nationality & visa status" as a suggested fix, which implies the checker flags missing nationality. It doesn't: `lib/checkerChecklist.ts` lists nationality among the things the site must not claim, and the page's own "What it doesn't do" note says so. The owner asked to fix it ("Yes, fix it", 5 Dec).
**Files:**
- edited: components/resume-checker/HeroVisual.tsx. The first suggested fix is now "Add visa status & notice period", two checks the engine does run (ResumeCheckerFAQ: visa status, notice period, driving licence). Comment added beside it.
**Notes:** still open, not requested: "break ATS parsing at UAE banks and…" in content/blog/can-chatgpt-write-cv.mdx (l.82).
**Suggested commit:** fix(resume-checker): hero mock-up suggests only fixes the checker can flag

## [2026-12-05 16:50] Country guides: ATS claim and checker description corrected

**Goal:** the owner asked to fix the same unsourced ATS claim in the three country guides ("fix the three country guides' ATS claims too", 5 Dec).
**Files:**
- edited: content/blog/adapt-pakistani-cv-for-uae-jobs.mdx, cv-for-dubai-jobs-from-kenya-nigeria.mdx, cv-for-dubai-jobs-from-nepal.mdx. "Most large UAE employers filter CVs with software before a human reads them" is now "Many UAE employers, especially larger ones, screen CVs with software before a person reads them", with a link to `/blog/ats-cv-checklist-uae`.
- same Kenya/Nigeria and Nepal paragraphs: the checker's "40+ UAE-tuned checks including visa status and nationality" is now "…including visa status and notice period". The Pakistani guide's "Next step" made the same claim ("UAE-specific checks for visa status and nationality"); fixed the same way. Its builder line ("visa-status and nationality fields") is correct and unchanged.
- Pakistani guide: the long ATS sentence split in two; it no longer says the parsing problems are "exactly the ones above" (two of them were not mentioned above).
- `dateModified` left unchanged on purpose: one-sentence corrections, not refreshes. It drives the visible "Updated" line, the sitemap date and the Article schema.
**Review:** seo-reviewer pass on 5 Dec: no blockers; the SHOULD FIX (the Pakistani "Next step" nationality claim) and the sentence split applied. Not applied (optional): "recruiters and their ATS software" phrasing in all three intros and the Nepal excerpt; "40+ UAE-tuned checks" wording; link-text variety.
**Seen, outside these posts:** the checker page's hero mock-up (components/resume-checker/HeroVisual.tsx l.129) shows the suggested fix "Add nationality & visa status", which implies the checker flags nationality; `lib/checkerChecklist.ts` says the site must not claim that.
**Source corrections (do not reintroduce):**
- "Most large UAE employers filter CVs with software": no source.
- The checker does not check nationality: its own page says "it does not check for nationality, which stays your call to include" (components/resume-checker/WhatWeCheck.tsx); its UAE checks are visa status, notice period and driving licence (components/resume-checker/ResumeCheckerFAQ.tsx, app/resume-checker/page.tsx).
**Notes:** after this change no post says "most" UAE employers use ATS. Still open, not requested: "break ATS parsing at UAE banks and…" in can-chatgpt-write-cv (l.82).
**Suggested commit:** fix(blog): country guides drop the "most large UAE employers" ATS claim; checker described accurately

## [2026-12-05 16:20] ATS answers aligned with the checklist in two more posts

**Goal:** the L1 review found two posts still answering "do UAE/Dubai employers use ATS" by naming employers without a source, against the checklist's "Many do". The owner asked to align them ("align the other two posts' ATS answers too", 5 Dec).
**Files:**
- edited: content/blog/cv-format-uae-2026.mdx. FAQ answer (frontmatter and body, same text) now "Many do…" without ADNOC, Emirates Group, e&, ENOC, "most DIFC banks"; "ATS is everywhere" paragraph rewritten as "ATS screening is common" with a link to the checklist; opening answer says "many UAE employers" instead of "most large"; "hundreds of applications per role, and most CVs are filtered automatically" replaced with "Many CVs are screened by software". `dateModified: 2026-12-05`.
- edited: content/blog/how-to-make-cv-for-job-in-dubai.mdx. FAQ answer (frontmatter and body) now "Many do…" without "banks, airlines, telcos, real-estate groups, and DIFC firms"; the file-section line no longer names them and links to the checklist; "heavier ATS screening" now "ATS screening". `dateModified: 2026-12-05`.
**Source corrections (do not reintroduce):** named UAE employers as ATS users, "most large UAE employers", "hundreds of applications per role", and "heavier" ATS screening in Dubai: none has a source on file.
**Review:** seo-reviewer pass on 5 Dec: no blockers. SHOULD FIX applied: the Dubai post's "Mainland corporates" line (named Emirates Group, Emaar, ENOC, Majid Al Futtaim, du and e& as screening with software) and "DIFC… ATS-screened" softened; the cv-format FAQ "How long should a UAE CV be?" no longer says recruiters "typically scan hundreds of applications per role" (frontmatter and body); the footer "Last updated: August 2026" now "December 2026" to match `dateModified`. NICE applied: "a mainland corporate's screening, often an ATS"; "routinely attracts hundreds of applications within days" softened and the heading "Volume is extreme" now "Volume is high"; two sentences reworded. Not applied: hotel names as "photo-friendly" (Jumeirah, Address, Atlantis; not an ATS claim), the "uae resume" tag, extra body links.
**Notes / follow-up:** seen, not changed (outside the request): "Most large UAE employers filter CVs with software before a human reads them" in adapt-pakistani-cv-for-uae-jobs (l.196), cv-for-dubai-jobs-from-kenya-nigeria (l.129) and cv-for-dubai-jobs-from-nepal (l.220); "break ATS parsing at UAE banks and…" in can-chatgpt-write-cv (l.82).
**Suggested commit:** fix(blog): align ATS answers in cv-format-uae-2026 and how-to-make-cv-for-job-in-dubai with the checklist

## [2026-12-05 15:44] Index clean-up (L1): ATS post merged into the checklist; MOHRE post given the nine levels

**Goal:** both posts dropped out of Google's index in November ("Crawled, currently not indexed"). Triage in `docs/analytics-seo-review-2026-11/2026-12-05-l1-triage-ats-mohre.md` (parent folder); the owner approved making both changes ("Yes, make both", 5 Dec).
**Files:**
- deleted: content/blog/does-dubai-use-ats.mdx, public/blog/covers/does-dubai-use-ats.svg and .png. 1 click and 183 impressions from 1 Aug to 3 Dec; its rules repeated the checklist and its question was already in the cv-format-uae-2026 FAQ.
- edited: next.config.ts. 301 (308) `/blog/does-dubai-use-ats` → `/blog/ats-cv-checklist-uae`.
- edited: content/blog/ats-cv-checklist-uae.mdx. New section "Do UAE employers use ATS?" (what an ATS does, three steps) and a five-entry FAQ section with matching `faqs:`, both from the deleted post; `dateModified: 2026-12-05`; tag "does dubai use ats".
- edited: content/blog/mohre-cv-format-uae.mdx. Table of all nine MOHRE professional levels with u.ae's names and whether each can count as skilled work, with a dated source line; the section "What a UAE-ready CV needs instead" cut from a five-point list to two sentences pointing at cv-format-uae-2026; `dateModified: 2026-12-05`.
- edited (links only): can-chatgpt-write-cv, career-change-cv-uae, cv-for-freshers-uae (2), nursing-cv-uae, uae-cv-mistakes, why-cv-ignored-dubai (2: one repointed, one duplicate removed from "Related reading"). All now point at the checklist.
- edited: app/page.tsx and app/resume-checker/page.tsx "Read next" slugs; public/llms.txt (one line for the checklist instead of two); CLAUDE.md overlap list.
**Sources:**
- u.ae, "Professional levels of jobs in the UAE" (text provided by MOHRE; updated on u.ae 12 Aug 2026), read 5 Dec 2026: the nine level names and the four conditions for skilled work (levels 1–5, certificate higher than secondary, attested, AED 4,000 a month excluding commission). The post already stated the conditions correctly.
**Source corrections (do not reintroduce):**
- "ATS software is used by the majority of mid-to-large employers in the UAE" (checklist): no source; replaced with "Many do".
- "Large corporates and banks (Emaar, Majid Al Futtaim, Emirates, DIFC firms and similar) almost always do" (deleted post): no source; not carried over. Same kind of named-employer ATS claim the 31 Oct AI-citation report flagged on /resume-checker.
- "Most UAE employers of any size screen with software… That part is well established" (why-cv-ignored-dubai), "most established UAE employers" (cv-for-freshers-uae), "Most large UAE employers" (uae-cv-mistakes): no source; now "Many…", matching the checklist they link to.
- "40+ UAE-tuned checks, including everything on this list" (checklist): the checker does not match a CV against a job ad or judge layout (its own "What it doesn't do" note in components/resume-checker/WhatWeCheck.tsx); now points item 2 at /jd-match.
- "Newer platforms do basic semantic analysis — they score CVs higher when they contain measurable outcomes" (checklist): no source; softened.
- u.ae's English name for level 4, "Writing professionals", is a translation of المهن الكتابية (clerical occupations) on the Arabic page of the same URL (read 5 Dec 2026); the post now says so.
**Review:** seo-reviewer pass on 5 Dec: no blockers; both SHOULD FIX items applied (checker overclaim, the three "most" claims); NICE items applied: level-4 note, u.ae link in the source line, both excerpts updated, semantic-analysis line softened.
**Notes / risks / follow-up:**
- Google's AI Overview for "do Dubai companies use ATS" cited MakeMyCV fifth of seven on 31 Oct; which page it cited is not recorded. It may lapse while Google follows the redirect.
- Follow-up, not in this change: `cv-format-uae-2026` (FAQ and body) and `how-to-make-cv-for-job-in-dubai` (FAQ) still answer "do UAE/Dubai employers use ATS" by naming employers (ADNOC, Emirates Group, e&, ENOC, "most DIFC banks"; banks, airlines, telcos, DIFC firms) without a source. Align them with the checklist's "Many do".
- After release to `main`, request indexing for both posts in Search Console.
- Built on branch `l1-triage` in worktree `makemycv-site-wt-l1`, from `origin/staging` 0748b0e.
**Suggested commit:** fix(blog): merge does-dubai-use-ats into the ATS checklist; MOHRE post gets the nine u.ae levels

## [2026-11-28 14:32] Annual leave calculator: leave salary section (plan item P2)

**Goal:** the 28 Nov 2026 Search Console read (`docs/analytics-seo-review-2026-11/2026-11-28-search-console.md` in the parent folder) found about 2,000 impressions a month on leave-salary searches ("leave salary calculation in uae", "how to calculate leave salary in uae" and 14 more) where this page ranks 5 to 10, for 15 clicks. The page explained only the end-of-service case. Google's AI answer for these searches gives both formulas and cites Payslip.ae and Yomly. The owner approved drafting it ("Yes, draft it", 28 Nov).
**Files:**
- edited: app/annual-leave-calculator/page.tsx. New section "How is leave salary calculated in the UAE?" under the wage-basis box: the three situations (leave you take, unused days at end of service, cash-in while employed), each with the pay basis, formula and source, and one worked employee across all three. Meta description names leave salary and both pay bases (139 characters). Quick answer gains one sentence on leave you take. FAQ answers corrected and sourced: basic or full salary; carry forward or encash; who decides leave dates (one month's notice replaces "many companies set notice rules"). The old "How ... annual leave and leave salary are calculated" heading is now "How UAE annual leave is calculated", and its worked examples say "Unused leave paid out" instead of "Leave salary". Legal-basis line re-dated.
- edited: components/tools/CalculatorShared.tsx. The wage-basis box cited "Articles 51 & 29" for leave paid on basic wage; it now cites Cabinet Resolution 1/2022, Article 19 for leave. Shows on the gratuity, notice and leave pages.
**Sources (all read 28 Nov 2026 on uaelegislation.gov.ae; the law page says it was last updated 29 Jul 2024):**
- Federal Decree-Law No. 33 of 2021, Article 29(1): annual leave "with full pay"; 29(4): employer sets dates per work requirements in agreement with the worker and notifies at least one month in advance; 29(5): carrying forward needs the employer's approval; 29(6): "the wage for the period of his annual leave"; 29(8): employer may not prevent leave for more than two years unless the worker chooses to carry forward or take cash; 29(9): unused days are paid when service ends.
- Same law, Article 1: "Basic Wage" excludes allowances and benefits in kind; "Wage" is the basic wage plus the cash allowances and benefits in kind in the contract. Article 67: a month is 30 days.
- Cabinet Resolution No. 1 of 2022, Article 19(1): carry forward up to half of the annual leave, or agree a cash equivalent "according to his wage" when the leave is due (Arabic: وفقًا لأجره, the general word for wage); 19(2): the balance at end of service is paid according to the basic wage (Arabic: وفقًا للأجر الأساسي).
**Source corrections (do not reintroduce):**
- "By written agreement" for cashing in leave: the regulation says "agree", not "written".
- "The carried-forward portion can be encashed": the regulation offers carrying forward up to half OR a cash equivalent; it does not limit the cash to the carried-forward part.
- Leave paid on basic wage "(Article 29)": the basic-wage rule is Cabinet Resolution 1/2022, Article 19(2). Article 29 only says unused days are paid.
- Not stated, because no text read says it: that leave salary must be paid before the leave starts (the old 1980 law's rule; Decree-Law 33/2021 sets no date).
**Notes / risks / follow-up:**
- Calculator logic unchanged: it still covers entitlement and end-of-service encashment only. A "leave you take" mode would be a separate change.
- The HowTo schema still describes the end-of-service case only. The FAQ schema mirrors the visible FAQ as before.
- Seen, not changed: the settlement box says unused leave has "no minimum service (Art. 29)"; Article 29 grants no statutory leave before six months of service, so the line may read as wider than the law. Worth a look.
- Built on branch `leave-salary` in worktree `makemycv-site-wt-leave`, from `origin/staging` 775f1e7. Correction (5 Dec): merged into `staging` as `0748b0e` and pushed on 28 Nov on the owner's "Yes, push to staging"; not in production when corrected. Live in production since 6 Dec 2026 (site PR #47, main 1229ddc).
**Suggested commit:** feat(annual-leave): leave salary section with both pay bases, sourced FAQ fixes
## [2026-12-05 21:20] Privacy policy: the CV tailoring tool on JD Match
**Goal:** the app is about to switch on "Tailor my CV" on JD Match (the application pack, MakeMyCV Pro phase 2). It sends more of the CV to the AI service than any feature so far, so the policy has to say so before the feature is live. The owner approved the data flow on 5 Dec ("Yes, go ahead").
**Files:**
- edited: `app/privacy/page.tsx` — the "AI features" section names the CV tailoring tool and lists exactly what it sends (headline, summary, job history with titles, employers, dates and bullets, skills, certification names, visa and availability, plus the pasted job ad; never the name, contact details or photo), and adds it to the "we do not log or store" sentence. The verified-facts comment at the top gains the route and its source file. `LAST_UPDATED` is 5 December 2026.
**Notes / risks / follow-up:** released from a branch off `main` (`privacy-application-pack`) because `staging` carries 28 unreleased commits that are waiting on other decisions; `main` is merged back into `staging` afterwards. The list mirrors the app's `lib/tailor/payload.ts`; if that excerpt changes, this paragraph changes in the same release.
**Suggested commit:** docs(privacy): name the CV tailoring tool and what it sends

## [2026-11-22 01:44] Nurse page and nursing post: Sharjah Health Authority added

**Goal:** the automated (Codex) review of release pull request #45 said the nurse example page and the nursing post tell nurses which authority licenses them and leave out the Sharjah Health Authority (SHA). Checked against official pages on 22 Nov 2026: it holds. The owner approved checking and fixing it ("Yes, check and fix").
**Files:**
- edited: lib/cv-role-examples.ts (nurse only): the quick answer names "SHA for Sharjah"; the licence essential names SHA and gives Sharjah's two steps; the verification essential says what SHA's assessment service asks for; the licence skill chip reads "DHA / DOH / SHA / MOHAP Licence"; the first FAQ answer names SHA and the second FAQ question lists it. Three sources added (`SRC.sha`, `SRC.shaAssessment`, `SRC.sharjahDecision`).
- edited: content/blog/nursing-cv-uae.mdx: `dateModified: 2026-11-22` (`date` untouched). New SHA row in the authority table, one sentence on who SHA's rules cover, the short answer, the portals note, the verification paragraph, structure item 2, one example stage, and two FAQ answers (frontmatter and body, identical text).
- edited: public/llms.txt: the nurse page line and the nursing post line name SHA.
**Sources (all read 22 Nov 2026) and what each supports:**
- SHA issues the professional licence, nursing included, "authorizing them to work in a healthcare facility licensed by SHA"; the healthcare facility applies; "a valid professional assessment certificate is required": sha.shj.ae, "Request for Healthcare Professional License".
- The professional obtains the assessment certificate from SHA; the service asks for "recent data flow reports (if available)": sha.shj.ae, "Request for Healthcare Professional Assessment".
- The Sharjah Executive Council decision of 15 July 2025 applies to local health establishments of the Government of Sharjah and private health facilities in the emirate and free zones, and the professionals working in them; it does not apply to federal government health facilities operating in the emirate: ec.shj.ae news item of that date (the same text is on wam.ae).
- Sharjah Health Authority is the local health authority for Sharjah: u.ae "health regulatory authorities".
- MOHAP, DOH, DHA and SHA present the unified qualification requirements jointly: doh.gov.ae/en/pqr.
**Source corrections (do not reintroduce):**
- "DHA, DOH or MOHAP" as the full list of nurse licensing authorities. Sharjah has its own.
- SHA's site is sha.shj.ae. `sha.gov.ae` does not open (the address survives only in the authority's email).
- Not stated, because no official page read says it: that SHA "covers Sharjah" without qualification (federal facilities there are outside the decision), that SHA names DataFlow as its verification agency (its page says "data flow reports", lower case, "if available"), and that the assessment certificate alone lets a nurse practise.
**Notes / risks / follow-up:**
- seo-reviewer: no blockers. Its one SHOULD FIX (the verification paragraph read as covering Sharjah without saying anything about it) was applied, with four of its polish items: the circular FAQ sentence, the split sentence, "SHA-licensed facility", and the list of emirates in the short answer.
- Left as they are, on purpose: the post's title, excerpt and tags still say "DHA, DOH & MOHAP". The reviewer judged that acceptable; an "SHA" tag is an option.
- Not checked, and possibly the same kind of gap: Dubai Healthcare City has its own regulator, so "DHA for Dubai" may be incomplete for that free zone. No official page was read for it. Follow-up.
- Other posts that mention DHA (cv-format-uae-2026, first-time-ofw-cv-uae and six more) were not reviewed.
- The SHA service addresses contain Arabic letters and are written percent-encoded. If SHA moves its services to portal-sha.shj.ae (its home page already links there), these three links need updating.
- The review thread on GitHub was not replied to.
**Verification:** `npm run build`, tsc, lint (2 warnings, the cap), `npm run test` (102 calculator checks, resignation letter, `test:roles`) all pass. A script confirmed all five FAQ pairs are word-for-word identical in frontmatter and body, and the table has six rows of three cells. Against `next start`: both pages show the new wording, the FAQPage data carries it, the post's dateModified reads 2026-11-22 with datePublished unchanged, every new link points at the page read, and neither page overflows sideways at 375 or 1440 px.
**Suggested commit:** fix(cv-examples, blog): add Sharjah Health Authority to the nurse licensing guidance

## [2026-11-21 21:35] Audit batch B: links carry the template and the upload intent; three claims reworded; consent update fixed

**Goal:** the site half of batch B of the 21 Nov product audit (`docs/makemycv-uae-audit.md` in the parent folder: Q3, Q4, Q13, Q17 and defect P4), approved by the owner on 21 Nov. Ships with the app entry of the same time (`makemycv-app`, branch `audit-batch-b`) — deploy the two together: the app reads `?template=` and `?import=1`, stamps the new consent-text version, and carries the identical `lib/consent.ts`.
**Files:**
- edited: components/templates/TemplateGrid.tsx, components/home/TemplateShowcase.tsx: "Use This Template" links to `https://app.makemycv.ae/builder?template=<slug>`. They linked to the app root, so the choice was dropped and the visitor landed on Classic. The slugs already match the app's template ids.
- edited: components/home/HeroSection.tsx: the primary button goes straight to `/builder`; a second, quieter link under it, "Already have a CV? Upload it and edit it here", goes to `/builder?import=1` (`data-cta-id="home_hero_upload_cv"`). The audit read 61% of builder starters as importing a CV; the home page never mentioned it.
- edited: components/home/ProblemSolution.tsx: two cards reworded. Removed "UAE recruiters average about 7 seconds" (this repo's own content rules say the figure is from a US study) and "no nationality … signals you don't understand the market". The cards now say what a generic template leaves out (visa status, notice period, location) and that recruiters skim before they read. The hero's "7-second scan" brand line was left alone, by owner decision.
- edited: app/templates/page.tsx: "every layout is available with or without a photo" was not true; it now says most layouts are, and that Harvard and Professional never print one (FAQ answer and intro).
- edited: components/EmailSignup.tsx, app/thanks/ThanksMessage.tsx: "about twice a month" removed. Nothing sends on a schedule. The form says "Sent occasionally."
- edited: app/privacy/page.tsx: the cover letter's list of what is sent now names the first name, which has been sent since the feature launched, and says the surname is not.
- edited: lib/consent.ts: the consent choice is pushed as an `arguments` object, which is the only form Google Tag Manager treats as a command. Checked on production: the Array the code pushed left the consent state unchanged, so "Opt out" and "Accept" took effect only on the next full page load. Byte-identical with the app's copy.
**Notes / risks / follow-up:**
- Other pages still link to the bare app root (`APP_URL`: calculators, cv-maker-dubai, cv-examples). They work, and after the app release their query strings survive the redirect; they were not changed here.
- `home_hero_upload_cv` is a new `cta_id` value on the existing click tracking; no new event name.
- GA4 from the release date: EU visitors who accept are counted from the click, and visitors who opt out stop being counted at once.
- The privacy page's "Last updated" already reads 21 November 2026.
- Not checked: real phones.
**Verification:** `npm run build`, tsc, lint (2 warnings, the cap), `npm run test` all pass. In Chrome against `next start`: the hero links and all template links carry the right addresses; neither removed claim is on the home page; no horizontal overflow at 375 px. `lib/consent.ts` compared byte for byte with the app's.
**Suggested commit:** fix: audit batch B (template and upload links, three claims reworded, consent update)

## [2026-11-21 20:30] Nursing post refreshed to the sourced licensing wording

**Goal:** follow-up to the role pages (tracker item 16). `content/blog/nursing-cv-uae.mdx` and the new `/cv-examples-uae/nurse` page gave two different answers to "which licence", and the post's version (in `faqs`, so in FAQPage schema) rested on claims no official page confirmed.
**Files:**
- edited: content/blog/nursing-cv-uae.mdx: `dateModified: 2026-11-21` (`date` untouched). Authority table, short answer, sample licensing block and three FAQ answers (frontmatter and body, identical text) rewritten; two links to /cv-examples-uae/nurse; each authority row links its own official page.
- edited: lib/cv-role-examples.ts: the DOH statement on the nurse page now cites the DOH Healthcare Professionals Manual, which is where it was read, not the DOH FAQ.
**Source corrections (do not reintroduce):**
- Removed: MOHAP "covers Sharjah, Ajman, UAQ, RAK, Fujairah"; "three regulators"; exam vendors and portals not verified on official pages (Prometric, Pearson VUE, Mawared, Mumaris+); "DataFlow is mandatory for all non-UAE applicants"; "DHA Eligibility Letter" as the stage name; "many hospitals consider candidates mid-process".
- Now stated, with sources read 21 Nov 2026: DHA registration through Sheryan, activated into a licence by the hiring facility (DHA Sheryan FAQ); professionals must be licensed by DOH, previously known as HAAD, to practise in Abu Dhabi (DOH Healthcare Professionals Manual); MOHAP is the federal authority with its own licensing service that facilities apply through (MOHAP service page); documents verified at primary source and Registered Nurse needs a bachelor's degree in nursing (Unified PQR, April 2025); DataFlow named as a verification agency by all three.
**Notes / risks / follow-up:** seo-reviewer: passes, no blockers; its three polish items were applied. `npm run build`, tsc, lint and tests pass. The post's title still says "DHA, DOH & MOHAP Guide (2026)" and was left alone. hospitality-cv-uae.mdx still has no link to the hotel front desk page and uses a similar upsell example; not touched.
**Suggested commit:** fix(blog): nursing post licensing wording matched to official sources

## [2026-11-21 19:30] Ten role-specific UAE CV example pages (pilot)

**Goal:** tracker item 16 (docs/growth-roadmap-2026-11/TRACKER.md). The site had one examples page for six sectors and no page per job title, while the home page earns 78% of search clicks. This is a ten-page PILOT to be read in Search Console 28 days after it reaches production, not a content programme: 35 blog posts earn about 55 clicks a month and the five nationality guides earn almost nothing, so more pages are only justified if these ten earn impressions.
**Roles and why:** each is one job title from a domain the app already carries curated skills and bullet topics for (makemycv-app `lib/data/domainSkills.ts`, `ideaSuggestions.ts`), so nothing was invented from scratch. No keyword-volume tool was available; the choice rests on the app's domain list and on spreading across UAE employment sectors, and the 28-day read is what tests it.
- accountant (accounting): VAT and Corporate Tax give a UAE-specific angle no generic example has.
- sales-executive (sales): targets in AED, driving licence, territory.
- customer-service-agent (customerservice): metrics-led, languages and shifts.
- nurse (healthcare): the licence line is the single most UAE-specific CV fact.
- civil-engineer (engineering): project value, Dubai registration rule.
- hr-officer (hr): WPS, Decree-Law 33, Emiratisation.
- logistics-coordinator (logistics): customs documents, ports, free zones.
- receptionist (admin): visa status is the screen; family sponsorship and visit visa rules.
- real-estate-agent (realestate): broker card.
- hotel-front-desk-agent (hospitality): Opera PMS, languages, upselling.
**Files:**
- created: lib/cv-role-examples.ts: the one typed data file (answer, five weak/strong bullets, UAE Essentials with sources, ATS skills, four or five FAQs, guides) plus `getRoleExample`, `rolePath`, `roleQuestion`.
- created: app/cv-examples-uae/[role]/page.tsx: static route (`generateStaticParams`, `dynamicParams = false`), metadata through `buildPageMetadata`, one FAQPage (quick answer + visible FAQs), BreadcrumbList matching a visible breadcrumb, builder CTA with `ctaAttrs("cv_example_<role>_build_cv", "role_example_cta")`.
- created: scripts/check-role-examples.ts, wired into `npm run test` as `test:roles`: counts, length limits, answer/lead prefix, banned wording ("resume", the seconds claim, 92%, em dashes), guide slugs exist, sources are official .ae pages, llms.txt coverage, and no sentence repeated across two roles.
- edited: lib/seo-schema.ts (comment only: role pages now also render a breadcrumb).
- edited: app/cv-examples-uae/page.tsx (new "CV examples by job title" section; meta description now mentions the ten job titles), app/sitemap.ts (ten URLs), public/llms.txt (new section; the hub line now describes what the hub really is).
- edited (outside this repo): ../.claude/launch.json gained `site-prod-preview` (`next start` on 3107) so the built pages can be opened in the preview pane.
**Sources (all fetched and read 21 Nov 2026) and what each supports:**
- Notice period 30 to 90 days, Article 43: u.ae "terminating employment contracts".
- Federal Decree-Law No. 33 of 2021 in effect 2 Feb 2022: u.ae "employment laws and regulations in the private sector".
- WPS (establishments registered with MOHRE must pay wages through it): u.ae "payment of wages". Emiratisation / Nafis (named only, no figures): u.ae "Emiratis' employment in private sector".
- Family-sponsored residents can be hired on a work permit the employer obtains; a visit or tourist visa gives no right to work: u.ae "work permits", u.ae "tips to avoid labour and visa fraud".
- VAT 1 Jan 2018 at 5%; Corporate Tax 9% on income above AED 375,000 for financial years starting on or after 1 June 2023; EmaraTax: u.ae VAT and Corporate Tax pages, tax.gov.ae/en/emaratax.aspx.
- DHA registration through Sheryan, activated into a licence by the hiring facility: services.dha.gov.ae Sheryan FAQ. DOH (previously HAAD): doh.gov.ae FAQ and Healthcare Professionals Manual. MOHAP licensing service: mohap.gov.ae. Federal role and Sharjah Health Authority: u.ae "health authorities". DataFlow named as a verification agency: the DHA, DOH and MOHAP pages above. Primary source verification and "Registered Nurse: bachelor's degree in nursing": Unified Healthcare Professional Qualification Requirements, April 2025 (MOHAP PDF).
- Dubai brokers must be in the brokers registry and hold a RERA broker card; applicants must have passed the test: dubailand.gov.ae FAQ and the "real estate professional practice card" service page.
- Dubai contracting-company engineers must be Society of Engineers members and pass technical competency exams: Administrative Resolution No. (253) of 2021, dlp.dubai.gov.ae.
**Source corrections made while writing (do not reintroduce):**
- "MOHAP licenses nurses in Sharjah, Ajman, UAQ, RAK and Fujairah" could NOT be confirmed on any official page; u.ae names a separate Sharjah Health Authority and the 2025 PQR is co-issued by it. The new nurse page says only that MOHAP is the federal authority with its own licensing service. **content/blog/nursing-cv-uae.mdx still states the five-emirate version (body, table and `faqs`) and was not touched here: follow-up.**
- A nurse does not obtain a DHA licence alone: registration first, then the facility activates it. The PQR lists no minimum experience for Registered Nurse ("2 years" applies to Nurse Practitioner); no experience rule is stated on the page.
- "RERA certified" is not used; DLD's page does not name DREI or a "RERA exam", and card validity follows the trade licence, so no course name or validity period is stated.
- The Society of Engineers rule is Dubai-only and, as verified, for contracting companies (consultancy criteria sit in Resolution 51 of 1998, not read). Not stated as UAE-wide.
- Dropped as unverifiable on official pages: JAFZA / Jebel Ali "operated by DP World", Tasheel as the name of MOHRE centres, RTA licence exchange "without tests", any Emiratisation percentage (the 10% target ends 31 Dec 2026).
**Notes / risks / follow-up:**
- All bullets are illustrative with placeholder numbers and say so on the page; no employer is named. Market-frequency wording ("adverts commonly ask", "employers often screen") was removed after the seo-reviewer pass; the advice is conditional ("if the advert asks for it").
- The quick answer leads with the answer itself, not with "MakeMyCV" as the AiAnswer comment asks: a direct answer was the brief.
- Cannibalisation to watch at the 28-day read: /cv-examples-uae/nurse against /blog/nursing-cv-uae, and the hotel page against /blog/hospitality-cv-uae. Each role page links to its guide.
- www.doh.gov.ae fails TLS for command-line clients (curl, WebFetch) and opened only by direct download; check the link in a browser when next reviewing.
- seo-reviewer pass applied (no blockers). Left as follow-ups because they need the blog pipeline: refresh nursing-cv-uae.mdx to match the sourced licensing wording and link it to /cv-examples-uae/nurse; link hospitality-cv-uae.mdx to the hotel page.
- The role pages share the default og-image.png.
- Not released. The 28-day Search Console read starts on the day `staging` is merged to `main`, not on 21 Nov.
**Suggested commit:** feat(cv-examples): ten role-specific UAE CV example pages (pilot)

## [2026-11-21 18:50] Next.js 16.4.3 to 16.4.6 (security advisories)

**Goal:** clear the Next.js advisories `npm audit` reports for 16.0.0-16.4.4. `npm run build` was stopping about every other run with a SecurityFatalError.
**Files:**
- edited: package.json, package-lock.json: `next` pinned to 16.4.6. Nothing else bumped.
**Notes/risks:** patch release in the same minor line; no code change needed. Checked: tsc, lint (2 warnings), `npm run test`, `npm run build` twice with no advisory stop. Still open in `npm audit` and not touched here: high-severity entries in `sharp`, `velite`, `zod`, `js-yaml`, `picomatch`, `flatted` and `brace-expansion` (build-time and tooling dependencies), plus moderate ones.
**Suggested commit:** chore(deps): next 16.4.6 for security advisories
## [2026-11-21 17:05] Tool pages: calculator first, per-tool CV line, header link, cv-maker-dubai retired, llms.txt, comparison table

**Goal:** tracker items 5-10 (docs/growth-roadmap-2026-11/TRACKER.md). Tool pages earn about a third of search impressions and produced 1 CV export from 166 landings in 1-12 Nov.
**Files:**
- edited: app/gratuity-calculator, notice-period-calculator, annual-leave-calculator, resignation-letter-generator page.tsx: the tool island now comes before the quick-answer block and the hero padding is tighter, so the first input is on the first screen (it was at 1,018px on a 735px viewport). Content and schema are unchanged, only the order.
- edited: components/tools/CalculatorShared.tsx: `NextRoleCta` has one heading and line per tool (`NEXT_ROLE_COPY`).
- edited: components/Navbar.tsx, components/seo/CareerToolLinks.tsx: header link "Free Tools" to `/#free-tools` (new section id); "Contact" leaves the header and stays in the footer.
- deleted: content/blog/cv-maker-dubai.mdx; edited next.config.ts (301 to /free-cv-maker-dubai), cv-format-uae-2026.mdx and how-to-make-cv-for-job-in-uae.mdx (inbound links retargeted).
- edited: public/llms.txt: fuller lines for the four tools, the three missing posts added, the retired post removed.
- edited: app/free-cv-maker-dubai/page.tsx: `CvMakerComparison` table (MakeMyCV.ae, generic template, general AI chatbot).
**Notes/risks:** the 13 Nov plan asked to hold page changes on the tool pages until 28 Nov so the 31 Oct title change gets a clean 28-day read; releasing earlier mixes the two effects. The comparison table names no competitor and no price on purpose: competitor data in docs/viability-audit-2026-11 was never verified hands-on. The CV line is per tool, not per result: making it read the calculated figure needs the client island to render it. `npm run build` stops on a Next.js 16.4.3 security-advisory notice about every other run and passes on retry.
**Suggested commit:** feat(tools): calculator first, per-tool CV line, free-tools header link; retire cv-maker-dubai

## [2026-11-21 16:00] Per-tool share images

**Goal:** tracker item 4 (docs/growth-roadmap-2026-11/TRACKER.md). All 12 non-blog pages shared one generic og-image.png, so a calculator link pasted into WhatsApp looked like the home page.
**Files:**
- created: scripts/generate-tool-og.mjs and public/og/*.png (gratuity, notice, annual leave, resignation letter, resume checker, JD Match).
- edited: the six page.tsx files pass `image: "/og/<page>.png"` to buildPageMetadata; the stale 404 comment on /resume-checker is gone.
**Notes/risks:** re-run the script after changing a card's copy; never hand-edit the PNGs. WhatsApp and LinkedIn cache previews, so old shares keep the old card.
**Suggested commit:** feat(seo): a share image for each tool page

## [2026-11-21 15:40] WhatsApp share on calculator results; blog share clicks tracked

**Goal:** tracker item 3 (docs/growth-roadmap-2026-11/TRACKER.md). The calculators bring search traffic but had no way to pass a result on, and blog share clicks were invisible in GA4.
**Files:**
- edited: components/tools/CopyBreakdownButton.tsx: new `WhatsAppShareButton` (opens wa.me with the same breakdown text the copy button produces; that text already carries the calculator URL).
- edited: components/tools/GratuityCalculator.tsx, LeaveCalculator.tsx, NoticePeriodCalculator.tsx: button added beside "Copy breakdown". Not added to the resignation letter.
- edited: components/blog/SharePost.tsx: every share control carries `cta_click` attributes (`blog_share_whatsapp|linkedin|x|native|copy`, location `blog_share`).
**Notes/risks:** uses the existing `cta_click` event, so no GTM change is needed. Nothing is sent to us; the text goes only to the chat the person picks.
**Suggested commit:** feat(share): WhatsApp share on calculator results, track blog shares

## [2026-11-21 14:30] Human CV review: launch copy for switching the flag on

**Goal:** tracker item 1 (docs/growth-roadmap-2026-11/TRACKER.md). The owner decided on 2026-11-21 to switch the AED 79 offer on while still on Vercel's free plan; these are the launch-list edits from docs/human-review-launch-2026-11/PLAN.md section 9.
**Files:**
- edited: lib/mdx.tsx: new flag-gated `HumanReviewNote` MDX component (renders nothing with the flag off, so no post links to a 404).
- edited: content/blog/best-cv-writers-uae.mdx: disclosed mention through `HumanReviewNote`, "spend the AED 400+" reworded to "pay for a writer", dateModified.
- edited: content/blog/cv-maker-dubai.mdx: "that's the whole model" removed, "entire product" is now "entire builder", dateModified.
- edited: app/support/page.tsx ("The builder is free, always."), app/privacy/page.tsx (LAST_UPDATED 21 November 2026), public/llms.txt (Human CV Review line).
**Notes/risks:** the llms.txt line is not flag-gated: remove it by hand if the flag is ever turned off. seo-reviewer run on both posts, both SHOULD FIX items applied. `npm run build` stopped once on a Next.js security-advisory notice for 16.4.3 and passed on retry; the upgrade is still to do. Turning the offer on needs NEXT_PUBLIC_HUMAN_REVIEW=1 in Vercel on both projects and a redeploy.
**Suggested commit:** feat(human-review): launch copy and a gated blog mention

---

## [2026-11-07 21:58] Track B: human CV review page, built and switched off

**Goal:** have the paid review ready to launch when the gate in docs/human-review-launch-2026-11/PLAN.md opens. With NEXT_PUBLIC_HUMAN_REVIEW unset nothing about it renders and /human-cv-review is a 404.
**Files:**
- created: lib/features.ts, app/human-cv-review/page.tsx, components/human-review/CopyMessageButton.tsx.
- edited: lib/social.ts (SERVICE_PAGE_URL), next.config.ts (/pricing redirect by flag), app/sitemap.ts, components/Footer.tsx, app/support/page.tsx, app/privacy/page.tsx (one pointer line), .env.example: all gated on the flag.
**Notes/risks:** the page makes no licence claim, by owner decision. Before turning on: set LAST_UPDATED on /privacy, edit public/llms.txt, cv-maker-dubai.mdx:85, support/page.tsx:223,266, and best-cv-writers-uae.mdx (dateModified, seo-reviewer); add human_review_view to the GTM regex. See the plan's launch list.
**Suggested commit:** feat: add human CV review page behind a flag

## [2026-11-07 21:35] Track A: owner name removed, six social profiles, exit follow card

**Goal:** owner decisions in docs/human-review-launch-2026-11/PLAN.md: no personal name on the site, all social profiles listed, and a follow ask when a desktop visitor leaves. Wording that said no paid tier or no upsell now refers to the builder, so it stays true if a paid review is offered later. Nothing here sells anything.
**Files:**
- edited: app/support/page.tsx, app/thanks/page.tsx, components/Footer.tsx, components/KarakPicker.tsx, components/TipJar.tsx: name and first person removed; photo lookup removed.
- edited: lib/seo-schema.ts: founder node removed; blog author is now an Organization. app/author/makemycv-team/page.tsx, components/blog/AuthorBlock.tsx: specialist and editorial-team claims replaced; How we write section added.
- edited: lib/social.ts, components/SocialIcons.tsx, components/Footer.tsx, lib/seo.ts: six profiles, with X and Threads in sameAs. app/blog/[slug]/page.tsx: twitter handle corrected to @makemycv_ae.
- created: components/ExitFollowCard.tsx, mounted in app/layout.tsx. components/blog/AuthorBlock.tsx: follow line.
- edited: components/home/FAQ.tsx, components/home/FinalCTA.tsx, components/resume-checker/HowItWorks.tsx, components/resume-checker/ResumeCheckerFAQ.tsx, app/about/page.tsx: free wording scoped to the builder.
**Notes/risks:** exit_prompt_shown needs adding to the GTM trigger regex and publishing, or the stop rule has no denominator. The card rule that avoids the consent banner could not run locally because the banner needs a GTM id; check it on the preview. paypal.me/Abdullah2431 still shows the first name: the owner keeps PayPal and needs a new handle set through NEXT_PUBLIC_PAYPAL_ME_HANDLE.
**Suggested commit:** feat: remove owner name, list all social profiles, add exit follow card

## [2026-11-07 15:15] Stop named crawlers running the proxy; remove Speed Insights

**Goal:** the free Vercel team is at 3h 57m of its 4h CPU limit, with a safe daily rate of only about 420 s until about 24 Nov. Crawlers keep no cookies, so each of their page requests ran the proxy for nothing.
**Files:**
- edited: `proxy.ts` - the page entry of the matcher now also skips a named list of crawlers by user agent.
- edited: `app/layout.tsx` - removed `<SpeedInsights />` (the team is at the 10,000 event limit; GA4 and PageSpeed cover it).
- edited: `package.json`, `package-lock.json` - removed `@vercel/speed-insights`.
- edited: `app/privacy/page.tsx` - internal comment only; the visible policy never named Speed Insights, so `LAST_UPDATED` is unchanged.
**Notes / risks / follow-up:** the list names crawlers on purpose: a missing `mmcv_geo` cookie reads as non-EU, so a loose "bot" match could turn analytics on by default for a real EU visitor (Cubot phones have "bot" in their user agent). A crawler based in the EU now reads as non-EU, which affects bots only. Crawlers using browser-like user agents are not caught, so measure the saving on the usage chart a few days after release. `vitals.vercel-insights.com` stays in the CSP; it is unused but harmless.
**Suggested commit:** perf(proxy): skip named crawlers and remove Speed Insights

## [2026-11-05 14:30] Remove false and unsupported claims from public copy

**Goal:** the 2026-11-05 viability audit found live statements the product cannot back up. Fix them so the public copy is true before any commercial test.
**Files:**
- edited: `app/free-cv-maker-dubai/page.tsx` - removed "A Pro tier ... is available" and "No sign-up means no data collection" (both false); "Every template ... no sidebars" and "checker verifies every template" (design-led sidebar templates exist; no such check exists); "free tier" wording.
- edited: `components/home/FAQ.tsx`, `app/templates/page.tsx` - no more unconditional "Yes" or "Passes ATS" (no test against any real ATS exists); answers now separate ATS-Friendly from design-led templates.
- edited: `components/home/FeatureGrid.tsx`, `components/home/ProblemSolution.tsx`, `components/resume-checker/FilterProblem.tsx` - dropped named employers and absolutes ("every major UAE employer", "never reaches a human"); "Nothing to leak" narrowed to the builder.
- edited: 11 `content/blog/*.mdx` - "ATS-tested" to "ATS-friendly" (19 places); seo-reviewer SHOULD FIX items applied in `cv-maker-dubai` and `hospitality-cv-uae`; "parse-tested" removed from `should-cv-have-photo-uae`. `dateModified` deliberately not bumped (wording tweak rule).
**Notes / risks / follow-up:** companion app PR changes `app/resume-checker/page.tsx`. Not changed, for owner decision: "free and always will be" lines (bind future pricing), hero "Your CV stays on your device", employer names in `app/templates/page.tsx` and five blog posts, Medium copies, and FAQ text AI engines have already quoted. Removing employer names may lose a little keyword relevance.
**Suggested commit:** fix(copy): remove false and unsupported public claims

## [2026-11-04 16:30] Proxy runs only on bot sweeps and a visitor's first page view

**Goal:** Vercel warned the free team was at its limits: Fluid Active CPU ≈ 3h59m of 4h over the last 30 days (this site 2h41m of it) and CDN requests 755K of 1M. In Next 16 `proxy.ts` is a function, and its catch-all matcher ran ~9.6K times a day, on every page, image, font and icon, to stamp a cookie most requests already had. That is the site's CPU line.
**Files:**
- edited: `proxy.ts` - matcher only. The bot-sweep prefixes are listed explicitly (their probes carry file extensions), and page paths without a dot match only while `mmcv_geo` is missing (`missing` cookie condition). The proxy body is unchanged.
**Notes / risks / follow-up:** Verified with `next start` + curl: `/` and `/blog` set the cookie without one and are untouched with one; `/logos/*`, `/static/cv-photo-amira.jpg` skip the proxy; `/static/js/main.js`, `/personashttp:/x.nl`, `/home/index.php`, `/en`, `/login` still get the bare 404 with or without the cookie; `/nope.php` renders the normal not-found as before. tsc, lint (2/2), `npm run build`. A new `BOT_PATHS` prefix now needs a matcher entry too (comment in the file). The app's proxy got the same change. Check the Fluid Active CPU chart on Vercel a day after deploy.
**Suggested commit:** perf(proxy): run only on bot sweeps and first page views

---

## [2026-11-02 23:00] Resignation letter downloads as an A4 PDF, not .txt

**Goal:** owner request. A .txt download is not how a professional resignation letter is handed in. The generator now produces a print-ready PDF, still built entirely in the browser (the page and the privacy policy promise nothing typed leaves the device).
**Files:**
- created: `components/tools/resignationPdf.ts` - `buildLetterPdf()` lays the preview's exact `letter` string onto A4 with jsPDF (Times 11.5 pt, 25 mm margins, wrapped, multi-page safe, signature space under "Yours sincerely,"). `downloadLetterPdf()` saves it. `pdfUnsupportedText()` detects text the built-in font cannot draw.
- edited: `components/tools/ResignationLetterGenerator.tsx` - "Download .txt" is now "Download PDF". jsPDF is dynamic-imported on click, so it never ships in the page's first load. When the details contain Arabic or other non-Latin script, the PDF is refused with an inline note to use Copy letter; the note clears as soon as the letter changes.
- edited: `app/resignation-letter-generator/page.tsx` - FAQ answer and featureList now say PDF.
- edited: `package.json`, `package-lock.json` - `jspdf` ^4.2.1.
**Notes / risks / follow-up:** Verified: a sample letter rendered to a one-page A4 PDF whose extracted text equals the preview text (PyMuPDF); in the browser the button creates an `application/pdf` blob, the Arabic guard shows and clears, and there are no console errors. tsc, lint (2 pre-existing warnings), `npm test`, `npm run build`. Arabic letters in the PDF would need an embedded Arabic font with shaping (the app's `lib/pdf/arabicText.ts` approach); not done here.
**Suggested commit:** feat(resignation): download the letter as an A4 PDF

---

## [2026-11-02 22:30] Consent banner painted with the server HTML (LCP)

**Goal:** PageSpeed mobile picked the consent banner's paragraph as the Largest Contentful Paint. The banner rendered nothing until hydration and then appeared, so the page's LCP waited on the JS bundle.
**Files:**
- edited: `components/consent/ConsentBanner.tsx` (byte-identical copy in makemycv-app) - the server always sends the bar. An inline PREPAINT script parsed just before it adds a `<style>` to `<head>` that hides `#mmcv-consent-ssr` when `mmcv_consent` is set and swaps in the EU wording when `mmcv_geo=eu`. Both wordings stay in the DOM in every render, so hydration only flips `display` and never repaints the text as a new, later element.
**Notes / risks / follow-up:** Verified on a local build with a dummy `NEXT_PUBLIC_GTM_ID` (so no hits reached GA): first visit shows the bar with no hydration errors; a stored choice hides it before paint; EU wording swaps; "Cookie settings" reopens it; choosing closes it. Lighthouse mobile: the banner is still the LCP element but now paints in the first frame (observed LCP = FCP, about 0.5 s).
**Suggested commit:** perf(consent): paint the banner with the server HTML

---

## [2026-11-02 21:30] Mobile performance: Sentry off the critical path, mono font not preloaded

**Goal:** PageSpeed Insights mobile (2026-11-02 20:48, Lighthouse 13.6) scored the home page 85 with a lab LCP of 4.2 s. Field data (CrUX, 28 days) passes: LCP 1.9 s, INP 132 ms, CLS 0. The lab LCP waited on the 115 KB (compressed) main chunk, which bundled the whole Sentry browser SDK, while a second web font was preloaded at high priority on every page.
**Files:**
- created: `lib/sentry-client.ts` - `loadSentry()` dynamic-imports the SDK once and runs the same `Sentry.init` as before (replay off, PII stripping unchanged); `reportError()` for the boundaries.
- created: `lib/sentry-client-impl.ts` - the only client module that imports `@sentry/nextjs`, with named re-exports so the async chunk tree-shakes (155 KB to 48 KB compressed).
- edited: `instrumentation-client.ts` - no static Sentry import; loads it on the first pointerdown, keydown, scroll or touchstart, or 10 s after `load`; CSP-violation reporting goes through `loadSentry()`. `onRouterTransitionStart` dropped (tracesSampleRate is 0, so it recorded nothing).
- edited: `app/error.tsx`, `app/global-error.tsx` - report via `reportError()`.
- edited: `app/fonts/site.ts` - JetBrains Mono `preload: false` (used only by below-the-fold labels).
**Notes / risks / follow-up:** Home-page initial JS falls from 295 KB to 240 KB compressed (main chunk 115 KB to 74 KB). Trade-off: an error thrown between page load and the first idle callback is not captured unless a boundary catches it. Lighthouse also picked the consent banner's paragraph as the LCP element on some runs: it appears only after hydration. Fixing that means server-rendering the banner in `components/consent/*`, which is byte-identical with the app, so both repos change together (not done here).
**Suggested commit:** perf(mobile): load Sentry after idle and stop preloading the mono font

---

## [2026-11-02 19:55] Technical SEO audit fixes: dates, sitemap, robots, breadcrumb schema, MOHRE links

**Goal:** first-weekend fixes from the 2026-11-02 technical SEO audit (`../_cowork/seo-audit-2026-11/TECHNICAL-SEO-AUDIT-2026-11-02.md`, findings E5, A3, H3, G8). Search Central: lastmod/dateModified should reflect significant changes only; markup must describe what the page shows.
**Files:**
- edited: `content/blog/{cv-for-freshers-uae,cv-format-uae-2026,how-to-get-a-job-in-dubai-2026,how-to-make-cv-for-job-in-uae,why-cv-ignored-dubai}.mdx` - `dateModified` restored to the previous value; the 2026-10-31 bumps were for 1-4-line internal-link edits. `dubai-cv-vs-abu-dhabi-cv.mdx` - set to 2026-08-04 (1a436ec changed the photo advice from "virtually mandatory" to "commonly included"), and its "Last updated" footer now says August 2026 (seo-reviewer SHOULD FIX). `cv-maker-dubai` and `how-to-make-cv-for-job-in-dubai` keep 2026-10-31 (real rewrites).
- edited: `content/blog/how-to-get-a-job-in-dubai-2026.mdx` - visible "Last updated: March 2026" now says August 2026, matching its dateModified 2026-08-11.
- edited: `app/sitemap.ts` - entries carry only `url` (+ real `lastModified` on posts); `changeFrequency`/`priority` dropped because Google ignores them.
- edited: `app/robots.ts` - removed the unsupported `Host:` line.
- edited: 14 `app/*/page.tsx` (about, annual-leave, author, blog, contact, cv-examples-uae, gratuity, jd-match, notice-period, privacy, resignation-letter, resume-checker, support, templates) + `lib/seo-schema.ts` - removed the two-level BreadcrumbList JSON-LD from pages that show no visible breadcrumb, and the now-unused `breadcrumbSchema()` helper. Blog posts keep theirs (visible crumb, emitted by `postSchema()`).
- edited: `components/tools/{Gratuity,Leave,NoticePeriod}Calculator.tsx` - dropped `nofollow` on the mohre.gov.ae citation link.
**Notes / risks / follow-up:** Rule for future edits: link-only or wording tweaks do NOT bump `dateModified`. Deliberately not changed: the site-wide WebApplication node (documented design; RatingsProof attaches aggregateRating to its @id) and the "MakeMyCV Team" Person author (needs an owner decision on a named author). Verified: tsc, lint (2 pre-existing warnings), `npm test`, `npm run build`; built robots.txt/sitemap.xml (51 URLs, 0 changefreq/priority) and JSON-LD checked in `.next/server/app`.
**Suggested commit:** seo: honest dateModified, leaner sitemap and robots, drop invisible breadcrumb schema

---

## [2026-10-31 15:40] Ops: daily production monitor + weekly competitor watch (session 6)

**Goal:** a real scheduler for the post-release checks that so far ran only when someone remembered
(docs/ai-mission/OPERATIONS_RUNBOOK.md in the workspace). Nothing in this entry changes the site itself.
**Files:**
- created: `scripts/prod-check.mjs` - the 8 post-release checks from the workspace
  `docs/ai-mission/tools/prod-check.mjs` (keep both in step) + `--sitemap`: sitemap.xml 200 and every `<loc>`
  answers 200 itself (redirects not followed, one retry, 4 in flight).
- created: `.github/workflows/prod-monitor.yml` - daily 04:15 UTC + dispatch + push-on-change: checks, sitemap,
  `npm run check:checklist` (a "skipped" counts as failure here); logs as artifacts; one open `prod-monitor` issue
  on failure (closed on recovery); the job fails so GitHub emails the owner.
- created: `scripts/competitor-check.mjs`, `scripts/competitor-urls.json` (53 public home/pricing URLs from the
  workspace competitors.json) and `.github/workflows/competitor-watch.yml` - Mondays 05:00 UTC: prices + feature
  terms per page, compared with last week's state (artifact `competitor-state`, 90 days); issue labelled
  `competitor-watch` only when new values hold on two consecutive 200 runs (rotating testimonials never confirm;
  amounts of 10,000+ ignored as salaries). Sequential, 1.5 s apart. Monitor dispatch input `simulate_failure` = alert drill.
**Notes / risks / follow-up:** `schedule:` fires only from `main`, so both become daily/weekly after the next
release; until then they run via `gh workflow run <file> --ref staging`. Local run 2026-10-31: prod-check 8/8,
sitemap 51/51 URLs 200, checklist contract ok (44). Lint 2/2 unchanged.
**Suggested commit:** feat(ops): daily production monitor + weekly competitor watch

## [2026-10-31 14:30] Dubai CV post restructured as an 8-step procedure (FEATURE_BACKLOG B9)

**Goal:** Perplexity answers "How do I create a resume for Dubai jobs?" from pikaresume / resumemate /
visualcv / bayut, all of which expose numbered steps plus a plain-text "quick template" block; our
`/blog/how-to-make-cv-for-job-in-dubai` was prose and ranked nowhere for that query
(PERPLEXITY_VISIBILITY.md Q2, backlog B9). Same slug, title, excerpt, tags and `date`; the body is now
answer-first intro, Step 1–8 H2s, a fenced `text` template with square-bracket placeholders, a
"Dubai-Specific Rules" list, the pre-existing "Where to Actually Make the CV" section and the FAQ.
**Files:**
- edited: `content/blog/how-to-make-cv-for-job-in-dubai.mdx` — restructure; `dateModified: 2026-10-31`;
  two new FAQs (notice period + visa status on the CV; file format + filename) mirrored in body and
  `faqs:`; new internal links to `/notice-period-calculator` and `/jd-match`; anchor text "ATS Resume
  Checker" → "ATS checker". All existing facts kept (four Dubai hiring markets, WhatsApp test, salary off
  the CV, driving licence, Dubai vocabulary, typing-centre AED 20–100 range). No new statistics; the one
  figure-like flourish the reviewer caught ("hundreds of CVs a week") was removed before commit.
**Notes / risks / follow-up:** seo-reviewer: PASS, no BLOCKER / SHOULD FIX. NICE left open: the title
still says "(What's Different in 2026)" while the body is a full build procedure; if GSC shows this post
and `how-to-make-cv-for-job-in-uae` trading impressions, shorten Steps 5–6 here and push weight into
"Dubai-Specific Rules" (the section the UAE guide lacks). Re-run the Perplexity Q2 query at the next
monthly AI-citation check. Gates: `npx velite` clean, tsc clean, lint 2 warnings (pre-existing).
**Suggested commit:** content(blog): restructure the Dubai CV guide as an 8-step procedure with a plain-text template

---

## [2026-10-31 12:45] Inbound links for the two 2026-10-31 posts (Mission 6 check)

**Goal:** `/blog/uae-cv-mistakes` had 2 inbound links (cv-format-uae-2026 and the hospitality post) and
`/blog/hospitality-cv-uae` had none; both needed at least two from relevant pages. Sitemap and blog index
already carry both (`getAllPosts()` on `published: true`, confirmed in the build), and each post already
links to the checker, JD Match and /cv-examples-uae.
**Files:**
- edited: `app/resume-checker/page.tsx` — ReadNext: `cv-format-uae-2026` → `uae-cv-mistakes` (the format
  guide stays on home, /templates and the notice-period calculator).
- edited: `app/templates/page.tsx` — ReadNext: `ats-cv-checklist-uae` → `uae-cv-mistakes` (the checklist
  stays on /jd-match and /resume-checker).
- edited: `app/cv-examples-uae/page.tsx` — new "Sector guides" ReadNext block before the internal-links
  section: `hospitality-cv-uae`, `nursing-cv-uae` (also had zero inbound links), `professional-summary-examples-uae-cv`.
- edited: `content/blog/cv-for-freshers-uae.mdx` — one parenthetical under "Handle Visa Status Honestly"
  linking the hospitality guide (qualitative wording, no figure); `dateModified` → 2026-10-31. seo-reviewer:
  PASS, no blockers; three pre-existing NICE items (FAQ 3 and FAQ 5 body wording drifts slightly from
  `faqs:`; FAQ 3 carries an unsourced "recruiters spend only seconds" clause) left for the next refresh.
- edited: `public/llms.txt` — both posts added (mistakes under "UAE CV format and ATS", hospitality under
  "by situation").
**Notes / risks / follow-up:** inbound links in the prerendered HTML after: mistakes 2 → 4 pages
(cv-format-uae-2026, hospitality-cv-uae, /resume-checker, /templates); hospitality 0 → 2 pages
(/cv-examples-uae, cv-for-freshers-uae) plus llms.txt for both. Gates: tsc clean, lint 2 warnings
(cap 2), `npm run build` green.
**Suggested commit:** seo(links): inbound links for the UAE CV mistakes and hospitality CV posts

---

## [2026-10-31 12:40] Checker-count drift check against the app (Mission 8)

**Goal:** this site stated "44 checks" and the four family counts in `WhatWeCheck.tsx`, and "40+ UAE-tuned
checks" in ~14 places, with nothing tying them to the app's score engine. The app now serves its list at
`GET https://app.makemycv.ae/api/resume-checker/checklist` (`{ version: 1, count, categories: [{ id, label,
count, items }] }`); this adds the site half of the contract. The rendered list stays static for SEO — no
build-time fetch — so the check is a CI script, not a runtime dependency.
**Files:**
- created: `lib/checkerChecklist.ts` — the one place with `CHECK_COUNT` (44), `checkFamilies` (ids =
  the app's category ids, counts 14/7/14/9, item wording), `CHECK_COUNT_COPY_FLOOR` (40, the "40+" copy),
  `CHECKLIST_ENDPOINT`, `CHECKLIST_CONTRACT_VERSION`. React-free so the script can import it under tsx.
- edited: `components/resume-checker/WhatWeCheck.tsx` — imports from that module; icons keyed by family id.
  Rendered output unchanged.
- created: `scripts/check-checklist-contract.mjs` — fetches the endpoint (`CHECKLIST_URL` overrides), checks
  version, total, per-category counts by id, the 40+ floor and the payload's own consistency. 200 + match →
  exit 0; mismatch → exit 1 with each difference; non-200 → "skipped: endpoint <status>", exit 0; network
  error → exit 1. Verified pass (against a local app dev server on :3700), 404-skip, and a simulated 45/15
  mismatch (exit 1). Uses `process.exitCode`, not `process.exit()` — the latter tripped a libuv assertion
  on Windows with an undrained response body.
- edited: `package.json` — `npm run check:checklist`.
- edited: `.github/workflows/ci.yml` — `checklist-contract` job, `continue-on-error: true`.
**Notes / risks / follow-up:** until the app's `stagingmmc` reaches `main`, production answers 404 and the
job reports "skipped". The "40+" strings themselves are not imported from the module (MDX files cannot);
the floor constant and the grep hint in the module's comment are the maintenance handle. If the engine
drops below 40 the script fails and names that copy. Gates: tsc clean, lint 2 warnings (cap 2), build green.
**Suggested commit:** ci(checker): checker-count contract check against the app endpoint

---

## [2026-10-25 22:45] Templates: Chronicle and Harvard pages + preview images; template count 14

**Goal:** The app's 13th and 14th templates (Chronicle: single-column timeline with a date gutter and
accent rail; Harvard: zero-colour serif, education-first one-page graduate format; app PR from
`stagingmmc`) need their gallery cards and preview images here, deployed together with the app PR.
**Files:**
- created: `content/templates/chronicle.mdx` (order 35, accent blue, tags New / ATS-safe / Single
  column) and `content/templates/harvard.mdx` (order 42, accent slate, same tags). No "Photo" tag:
  Chronicle's default is no photo and Harvard has no photo slot, so neither card gets the with/without
  toggle.
- added: `public/templates/{chronicle,harvard}-preview.png` + `-preview-thumb.webp` via
  `node scripts/import-template-previews.mjs chronicle harvard` (captures from the app repo).
- edited: `app/templates/page.tsx` — title, meta description, lead and FAQ answer said 10 templates;
  now 14, and the FAQ names Harvard for graduates and Chronicle for a career timeline.
  `app/free-cv-maker-dubai/page.tsx` ("Choose from 14 templates") and the comment in
  `components/home/TemplateShowcase.tsx` likewise.
**Notes / risks / follow-up:** `getFeaturedTemplates` is unused, so the orders only set the gallery
sequence. Verified: `npm run build` (Velite frontmatter), `npx tsc --noEmit`, `npm run lint` (2
pre-existing warnings).
**Suggested commit:** feat(templates): Chronicle and Harvard cards, previews and the 14-template count

## [2026-10-24 23:10] /support redesign: the ask comes first, karak tip picker

**Goal:** Design handoff `design_handoff_support_karak` (README + "Support Page v2" reference): reorder
the page so the ask is first and make the CTA playful. New order: hero with eyebrow pill, H1,
subline and the karak tip-picker card → Why support → About me → What you get → FAQ → footer CTA.
The standalone TipJar section and the hero's second line are gone (the line moved into the pill).
**Files:**
- edited: `app/support/page.tsx` — sections reordered and restyled to the handoff's spacing/type;
  copy unchanged; "What you get" now on paper-2 and FAQ on paper; About me is an avatar column +
  letter card with a mono signature; Why support has the side-by-side header and 01/02/03 indices.
- created: `components/KarakPicker.tsx` — client tip-picker: 1 / 3 / 5 karaks as a `radiogroup`
  (arrow, Home, End keys, roving tabIndex), reaction line and Ko-fi label follow the selection,
  pure-CSS cups (bob + steam, three sizes: big for one cup, md, and sm below the `sm` breakpoint
  where five md cups overflowed the 85px option on a 375px phone). Ko-fi/PayPal keep the same URLs,
  `data-event`s, `track("tip_click", { rail, context, cups })` and `markTipped()`; `data-cups` added.
- edited: `components/TipJar.tsx` — exports `KOFI_URL`, `PAYPAL_URL`, `markTipped` for the picker.
- edited: `app/globals.css` — `karak-bob` / `karak-steam` keyframes + reduced-motion rule.
- created: `public/paypal/paypal-mark.svg` — the bundle's placeholder; replace with PayPal's official
  brand mark at the same path.
**Notes / risks / follow-up:** `cups` is sent as an event parameter but GTM has no `cups` Data Layer
Variable yet; add it in GTM and to `PARAM_KEYS` in both repos' `lib/analytics.ts`. TipJar.tsx is no
longer rendered on the site (kept for its exports and the app mirror). Verified: tsc, lint (2
pre-existing warnings), `npm run build`, browser at 1440px and 375px (picker click + keyboard).
**Suggested commit:** feat(support): ask-first redesign with the karak tip picker

## [2026-10-24 22:40] Templates: Gulf Standard and Banner pages + preview images

**Goal:** The app gained two templates today (audit + founder pick: Gulf Standard, the labelled UAE
format with a passport photo; Banner, an accent header band with a photo over a single column).
The marketing site's template gallery and home showcase need their cards and images.
**Files:**
- created: `content/templates/gulf-standard.mdx` (order 15, accent indigo) and
  `content/templates/banner.mdx` (order 45, accent emerald) — tags New, Photo, ATS-Friendly,
  Single column (same vocabulary as professional-photo: "ATS-Friendly" wears the badge while
  "Photo" files the card under the photo filter; "ATS-safe" is reserved for the photo-less ones).
- created: `public/templates/{gulf-standard,banner}[-nophoto]-preview.png` (1588x2246 captures from
  the app's `/preview/<id>` route) and the matching `-thumb.webp` files (544x769) the showcase uses.
- created: `scripts/import-template-previews.mjs` — copies `../makemycv-app/artifacts/template-previews/
  <id>[-nophoto]-preview.png` into `public/templates/` and generates the 544x769 WebP thumbs with
  sharp. Usage: `node scripts/import-template-previews.mjs <id> ... | --all`. Thumb size must stay in
  step with `components/home/TemplateShowcase.tsx`.
**Notes / risks / follow-up:** Deploy together with the app's template PR — the cards link into the
app, which must know the ids. No copy beyond the frontmatter was written for the new cards.
**Suggested commit:** feat(templates): Gulf Standard and Banner cards, previews and an import script

## [2026-10-24 18:10] Analytics: reset GTM data-layer parameters on every push

**Goal:** GTM container version 4 (published 2026-10-24) forwards `tip_click` and `email_subscribe`
from www to GA4 through Data Layer Variables (`rail`, `context`, `source`, …). GTM keeps each key's
last value across pushes, so a second event could carry a parameter from the first. Mirror of the
same fix in makemycv-app/lib/analytics.ts.
**Files:**
- edited: `lib/analytics.ts` — `track()` pushes `{ event, ...PARAM_RESET, ...params }`; `PARAM_KEYS`
  lists the DLV keys read by the container.
**Notes / risks / follow-up:** The `[data-event]` dispatcher in `app/layout.tsx` pushes its own
payloads and is unchanged. Add a key in both repos when a new DLV is created in GTM.
**Suggested commit:** fix(analytics): reset data-layer parameter keys on every push

---

## [2026-10-24 10:40] Consent banner, CSP report-only, email opt-in, ratings proof, privacy policy rewrite

**Goal:** Site half of the feedback-and-consent work (see makemycv-app COWORK_CHANGELOG, same timestamp).
The live check found GA4 firing with no consent layer, Google Signals pinging doubleclick, and no CSP on
www at all.
**Files:**
- created: `lib/consent.ts`, `components/consent/{ConsentBanner,CookieSettingsLink,useClientValue}.tsx` —
  byte-identical copies of the app's (edit both). `app/layout.tsx` runs the Consent Mode v2 default before
  GTM and mounts the banner (both gated on GTM_ID); `proxy.ts` stamps `mmcv_geo` from the Vercel country
  header; `components/Footer.tsx` gets "Cookie settings".
- created: `components/EmailSignup.tsx` — posts cross-origin to app.makemycv.ae/api/subscribe (the app owns
  the list); renders only with `NEXT_PUBLIC_EMAIL_SIGNUP=1`; hides after a send. Mounted on every blog post
  above the closing band and on `/thanks`.
- created: `app/thanks/ThanksMessage.tsx` — `/thanks` is also the landing page for `?subscribed=1|expired`
  and `?unsubscribed=1` (client-side, page stays static).
- created: `components/home/RatingsProof.tsx` — the first homepage social proof, and the only kind allowed:
  real one-tap ratings + human-approved quotes from the app's summary endpoint; renders nothing below 25
  ratings; emits `aggregateRating` on the page where the number is visible (the exact condition
  `lib/seo-schema.ts` set). Hourly ISR.
- edited: `next.config.ts` — `Content-Security-Policy-Report-Only` mirroring the app's policy;
  `instrumentation-client.ts` reports violations to Sentry (first 3 per page). Flip to enforcing after a
  few quiet weeks.
- edited: `components/TipJar.tsx` — `tip_click` with rail + context.
- edited: `app/privacy/page.tsx` — "Analytics & cookies" rewritten (cookie names, region behaviour,
  `mmcv_consent`/`mmcv_geo`, Cookie settings link, advertising features off); new "Ratings and quotes" and
  "Email updates" sections; Supabase (EU) and Resend added to processors; short version updated; dated
  24 October 2026.
- edited: `.env.example` — `NEXT_PUBLIC_EMAIL_SIGNUP`.
**Notes / risks / follow-up:** The privacy policy now states Google's advertising features are OFF —
switch Google Signals off in the GA4 property before this deploys, or soften the sentence. Verified on a
local production build: CSP report-only header present with zero violations on the home page; EU banner +
Accept → cookie; blog form posts `{email, source:"blog"}` to the app; thanks messages; privacy sections.
**Suggested commit:** feat(site): consent banner + Consent Mode defaults, CSP report-only, email opt-in,
ratings proof, privacy policy for ratings/email/cookies

---

## [2026-10-24 07:40] WP-7 / WP-9 (site half): no nested <main> on error pages; privacy policy names the cover letter

**Goal:** Audit F19 (two `<main>` landmarks on the error and not-found pages) and the disclosure the
app's new cover letter needs: it is the first feature that sends CV text (an excerpt) to a server, so
the privacy policy must say so before it ships.
**Files:**
- edited: `app/error.tsx`, `app/not-found.tsx` — outer `<main>` → `<div>`; the root layout already
  provides the page landmark. Styling unchanged.
- edited: `app/privacy/page.tsx` — "AI features" now lists the cover letter writer and spells out the
  excerpt it sends (headline, summary, latest role, up to twelve skills, visa and availability lines,
  plus the job details typed — never contact details or the photo). The "we do not log or store"
  sentence covers it too. This wording mirrors `makemycv-app/lib/coverLetter/payload.ts`; change both
  together.
**Notes / risks / follow-up:** The site's `Logo` wordmark still uses weight 600 + `--brand-gold`
(2.6:1); the app moved to 700 + a `--brand-gold-text` (#B38A3C) for the ".ae" to pass axe. Copy that
here when the site gets an axe pass (the app's `scripts/builder-smoke.mjs` shows the pattern).
**Suggested commit:** fix(site): single main landmark on error pages; privacy policy covers the cover letter

---

## [2026-10-24 04:10] WP-6 (site half): proxy.ts, Sentry options, excerpt, stray file

**Goal:** Build-time warnings and leftovers from the Oct-2026 audit (F14, housekeeping).
**Files:**
- renamed: `middleware.ts` → `proxy.ts` (`export default function proxy`), the Next 16 convention;
  identical matcher and behaviour. The build no longer prints the middleware deprecation.
- edited: `next.config.ts` — Sentry's deprecated top-level `reactComponentAnnotation` / `disableLogger`
  moved under `webpack: { reactComponentAnnotation, treeshake.removeDebugLogging }`.
- edited: `content/blog/skills-vs-degrees-uae-cv.mdx` — excerpt trimmed 314 → ≤300 chars (Velite
  schema limit; it was reported as a build issue on every run). Wording kept, `date` untouched.
- deleted: `google4f67127b6f30fe74 (1).html` — a duplicated Search Console file at the repo root
  (not under `public/`), so it served nothing; verification stays via the `<meta>` tag in `app/layout.tsx`.
**Notes / risks / follow-up:** `npm run build` (53 routes, "ƒ Proxy"), lint and the 124 calculator /
letter tests pass. CI already existed for this repo (the audit's "no CI on the site" line was wrong —
corrected in `_cowork/audit-2026-10/04-findings.md`).
**Suggested commit:** chore(site): proxy.ts, Sentry webpack options, excerpt limit, stray file

---

## [2026-10-24 03:20] WP-2 (site half): the ATS checker now takes DOCX — copy updated

**Goal:** The app's checker accepts Word files from today (`makemycv-app` WP-2). Three places on
this site still said PDF only.
**Files:**
- edited: `components/resume-checker/HowItWorks.tsx` — step 00 title/body ("Upload your PDF or
  DOCX"); this array also feeds the HowTo JSON-LD, so schema and visible copy move together.
- edited: `components/resume-checker/ResumeCheckerFAQ.tsx` — "This checker only accepts PDF" →
  accepts text-based PDF and Word (.docx).
- edited: `app/resume-checker/page.tsx` — hero chip "PDF or DOCX · Results in about a minute".
**Notes / risks / follow-up:** Deploy the app change first or at the same time; the site copy
promises DOCX. `npm run build` / lint / tsc pass.
**Suggested commit:** content(checker): say the ATS checker accepts DOCX

---

## [2026-10-24 01:50] WP-5 (site half): honest claims, checker timing copy, same-tab product CTAs

**Goal:** Audit findings F12, F18, F20, F10 (`../_cowork/audit-2026-10/06-REPORT.md`). Marketing
absolutes over-promised relative to the (accurate) privacy page, the checker promised "30 seconds"
against a measured ~38 s, and every product CTA opened app.makemycv.ae in a new tab.
**Files:**
- edited: `app/about/page.tsx` — "Your CV data never leaves your browser" → what actually happens
  (browser-local CV; AI + checker send only submitted text; report auto-deletes in 24 h).
- edited: `components/home/ProblemSolution.tsx`, `components/resume-checker/FilterProblem.tsx`,
  `app/resume-checker/page.tsx` — the unsourced "75% rejected" figure softened to a claim the
  site can stand behind (software screens first; a large share rejected for parser-unreadable
  formatting). The site's own blog guardrails already ban unsourced recruiter statistics.
- edited: `app/resume-checker/page.tsx`, `components/resume-checker/{FinalCTA,WhatWeCheck,FilterProblem}.tsx`,
  `components/seo/CareerToolLinks.tsx`, three calculator pages — "30 seconds" → "about a minute"
  everywhere (16 occurrences incl. meta descriptions and the AiAnswer).
- edited: 23 `<a>`/`<Button>` tags across Navbar, Footer, home sections, templates grid, blog
  index/post chrome, JD-match/checker landings, support/thanks/error/404, calculator pages —
  `target="_blank"` + `rel` removed on links to app.makemycv.ae, the "(opens in new tab)" sr-only
  hints and the "opens the free builder" aria-label removed. Links inside MDX article bodies and
  all external links (MOHRE, Ko-fi, social) are unchanged.
- edited: `app/free-cv-maker-dubai/page.tsx` — unused `Link` import removed (lint was 3 warnings
  against a cap of 2 on `staging`; the gate is green again).
**Notes / risks / follow-up:** Decision taken per the audit's recommendation: primary CTAs open in
the same tab (Back works, one GA4 session across the www→app hop, better in LinkedIn/Instagram
in-app browsers). If a new-tab preference exists for a specific surface, re-add `target` on that
tag only. `npm run build`, `npm run lint` and `npx tsc --noEmit` pass.
**Suggested commit:** fix(site): honest privacy/ATS claims, checker timing copy, same-tab product CTAs

---

## [2026-08-25 17:30] AIO extractability optimisation — 4 blog posts

**Goal:** Flip uncited queries on Google AI Overview by applying the proven extractability formula:
Dubai-anchored FAQ in frontmatter + matching H3 in body + dateModified bump. Based on the 23 Aug
GEO audit which showed AIO jumping from 4→10 citations but 10 queries still uncited.

**Files:**
- edited: `content/blog/should-cv-have-photo-uae.mdx` — added FAQ "Should I put a photo on my CV for a Dubai job?" (frontmatter + body), dateModified → 2026-08-25. Targets Q10.
- edited: `content/blog/cv-for-freshers-uae.mdx` — added FAQ "How do I write a CV for a Dubai job with no work experience?" (frontmatter + body), dateModified → 2026-08-25. Targets Q17.
- edited: `content/blog/expat-cv-uae-guide.mdx` — added FAQ "What are the best CV tips for expats moving to Dubai?" (frontmatter + body), dateModified → 2026-08-25. Targets Q18 recovery (was cited 10 Aug, lost to GulfTalent+labeeb).
- edited: `content/blog/cv-format-uae-2026.mdx` — added FAQ "What should a UAE CV include?" (frontmatter + body), dateModified → 2026-08-25. Targets Q7 — highest-priority gap, never cited on any engine across 7 runs.

**Notes / risks / follow-up:**
- All 4 posts already had FAQPage schema — the GEO report assumed they didn't. The real gap was query-phrasing mismatch and lack of "Dubai" anchoring (Bing data shows 11.5× share gap between "dubai cv format" vs "UAE cv format").
- CRLF → LF line ending conversion occurred on all 4 files (known Cowork commit issue). Git autocrlf handles normalisation but `git diff --stat` shows near-whole-file changes. Content diff is clean — only FAQ additions and dateModified.
- `uae-cv-requirements` slug referenced in GEO report does NOT exist — cv-format-uae-2026 is the sole owner per cannibalisation rules. Corrected in this edit.
- Emirates ID homepage conflict (from content guardrails) checked: already resolved in current codebase. FAQ.tsx correctly says "Leave your Emirates ID number off." No change needed.
- These are on `staging` branch, uncommitted. Abdullah needs to review and push.

**Suggested commit:** content(blog): add Dubai-anchored FAQs for AIO extractability on Q7/Q10/Q17/Q18

---

## [2026-08-24 21:00] Blog batch — 1 refresh + 2 new posts (week of 17–24 Aug)

**Goal:** Ship three blog posts from the weekly brief (17–24 Aug 2026). Protect ranking equity
on the existing `why-cv-ignored-dubai` slug by refreshing it rather than creating a competing
second post. Two genuinely new slugs for AI skills and Nafis regulatory changes.

**Verdicts:**
- Idea 1 "Why You're Not Hearing Back" → **REFRESH** of `why-cv-ignored-dubai` (same search intent)
- Idea 2 "AI Skills on Your CV" → **NEW** slug `ai-skills-on-cv-uae` (distinct from `can-chatgpt-write-cv` and `skills-vs-degrees-uae-cv`)
- Idea 3 "Nafis Salary Support September 2026" → **NEW** slug `nafis-salary-support-september-2026`

**Files:**
- edited: `content/blog/why-cv-ignored-dubai.mdx` — added PeopleScout/TrueBlue candidate-experience
  data (25% very confident, 9/10 ghosted, 64% no response, 65% no AI disclosure), new section
  "The Five UAE-Specific Fields Recruiters Check Before Reading Anything Else" (visa status, notice
  period, location, nationality, driving licence), expanded honest-summary section with redirect
  advice, new 7th FAQ, added `dateModified: "2026-08-24"`, new tag "does anyone read my cv uae",
  cross-links to `cv-format-uae-2026`, `expat-cv-uae-guide`, `ai-skills-on-cv-uae`
- created: `content/blog/ai-skills-on-cv-uae.mdx` — GulfTalent 3.4% Gulf AI demand, three-level
  AI skill framework, 5-function credible-vs-weak bullet table, Robert Walters 42% irrelevant
  applications, AI-written vs AI-skilled trap, 6 FAQs, 8 internal links
- created: `content/blog/nafis-salary-support-september-2026.mdx` — Dh6K minimum / Dh20K cap,
  education-tiered support table (5 rows), pension contribution shift, GPSSA part-time pension
  (8–32 hrs, Ma'ashi platform), Emiratisation CV positioning, Dh500 phase-down, 6 FAQs, 8 internal links
- created: `public/blog/covers/ai-skills-on-cv-uae.svg` — green accent, "CV TIPS" eyebrow
- created: `public/blog/covers/nafis-salary-support-september-2026.svg` — blue accent, "UAE JOB MARKET" eyebrow

**Source corrections applied (brief → post):**
- PeopleScout "confident" → "very confident" (exact source wording)
- Robert Walters "40% reject" → "42% receiving more irrelevant applications" (different verb, different number)
- Nafis below-secondary tiers: brief lumped into one row → split into married/dependents (Dh4K)
  and single (Dh3K) per the Gulf Business source

**Guardrails:** No banned claims. "Resume" only in product names and tags. All figures labeled
with correct market (Gulf-wide vs UAE-specific).

**Notes / risks / follow-up:**
- `why-cv-ignored-dubai` body now ~2,326 words (target 1,200–1,800) — acceptable for a data-rich
  REFRESH with two new substantive sections. Monitor readability metrics.
- Blog count after merge: 31 posts (29 existing + `cv-for-dubai-jobs-from-nepal` from last batch + 2 new).
- No `validate_post.py` script exists yet — validation run manually (frontmatter limits, FAQ↔body
  mirror, banned claims, H1-in-body, internal links, word count). All pass.
- No `seo-reviewer` agent at `.claude/agents/seo-reviewer.md` — skipped.

**Suggested commit:**
```
content(blog): add AI skills + Nafis posts, refresh why-cv-ignored

- New: ai-skills-on-cv-uae (GulfTalent AI demand, credible bullet framework)
- New: nafis-salary-support-september-2026 (Sep 2026 restructuring, pension shift)
- Refresh: why-cv-ignored-dubai (PeopleScout data, five UAE-specific fields)
- 2 new cover SVGs
```

---

## [2026-08-17 22:20] Emirates ID removal, edge 404 bot guard, llms.txt rebuild, OG 404 fix

**Goal:** Abdullah's batch of 17 Aug. The honesty pass is **parked by his decision** — everything
here is separate from it, with one carve-out he asked for explicitly (Emirates ID).

**Files:**
- edited: `app/page.tsx`, `components/home/FAQ.tsx`, `components/home/FeatureGrid.tsx`,
  `components/home/ProblemSolution.tsx`, `lib/seo-schema.ts` (×2),
  `content/blog/how-to-make-cv-for-job-in-uae.mdx` — removed **Emirates ID** everywhere it was
  presented as a UAE Essentials field or as CV advice.
- created: `middleware.ts` — edge 404 guard for scanner path sweeps.
- edited: `public/llms.txt` — full rebuild.
- edited: `app/resume-checker/page.tsx` — OG image repointed off a path that never existed.

**Emirates ID — this was worse than bad advice, it was a phantom feature.**
Verified in `makemycv-app/components/builder/steps/UAEEssentialsStep.tsx`: the step's fields are
**visa status, availability/notice period, UAE driving licence, nationality**. There is no Emirates
ID field and there never has been. The site claimed one in six places, including `WebApplication`
schema `featureList` — so we were advertising a feature that doesn't exist *and* telling UAE job
seekers to put an identity-document number on a document that gets forwarded around. The FAQ answer
now says the opposite, and says why. **Left untouched deliberately:**
`content/blog/how-to-get-a-job-in-dubai-2026.mdx:184` — "Emirates ID biometrics" there refers to the
residence-visa process, which is factually correct.

**The middleware is the highest-risk change here; it is regex-tested.**
Blocks only paths observed in the GA4 bot sweep (~229 views / ~226 fake "users" in 28 days, ~23% user
inflation, making "Page not found" the second-biggest page on the site). Returns a bare 404 before
React — and therefore before GTM — loads, so probes stop minting sessions. Also cuts function
invocations.
- ⚠️ **`/static` is NOT blocked wholesale.** `public/static/cv-photo-amira.jpg` is a real referenced
  asset; the audit's suggested path list would have silently broken it. Only `/static/js` and
  `/static/media` are blocked.
- `/personas` is prefix-matched, not boundary-matched, because scanners also request malformed
  variants like `/personashttp:/iphoneservicelimburg.nl`.
- Verified with a standalone regex harness: **29 real routes/assets pass, 18 observed bot paths
  blocked, 0 false positives.**
- ⚠️ `/en` and `/login` are blocked because nothing serves them today. If an English locale prefix is
  ever added, or the marketing domain proxies auth, remove that entry FIRST — otherwise the new route
  404s with nothing to explain it.

**llms.txt was badly stale** — 19 of 30 posts (the blog has grown to 30; `skills-vs-degrees-uae-cv`
and `uae-sectors-hiring-2026` were both missing), no `/jd-match`, `/privacy`, `/support` or
`/resignation-letter-generator`, and it repeated the Emirates ID claim. Rebuilt with all 30 posts
grouped by intent (format/ATS · by situation · by country of origin · market), all four missing pages
added, and the entity name corrected to MakeMyCV.ae. `7-seconds-thats-it` is still listed — the
decision to retire or rewrite it is parked with the honesty pass — but it no longer *leads* the file,
which is what an LLM reads first.

**OG:** `app/resume-checker/page.tsx` pointed `image` at `/og/resume-checker.png`. `public/og/` is not
a directory in this repo, so every OG and Twitter card for that page resolved to a 404 and previews
rendered blank. Repointed to the real `/og-image.png`. A bespoke card would convert better and can be
generated from `scripts/generate-og-image.mjs` — not done here.

**Notes / risks / follow-up:**
- **Not committed** — Cowork cannot write the git index through this mount. Needs `git add` / `commit`
  / `push`. Still-uncommitted from 12 Aug: the `ORG_SAME_AS` Medium line in `lib/seo.ts`.
- **Preview-test the middleware before promoting.** It runs on every request. Walk `/`, `/blog`,
  `/templates`, `/static/cv-photo-amira.jpg` and one blog cover on the preview deployment.
- No build run — `npm run build` on this mount is impractically slow. Changes are copy strings, one new
  edge file, and a static text file.

**Suggested commit:** fix(content,seo): drop phantom Emirates ID field, add 404 bot guard, rebuild llms.txt

---

## [2026-08-17 14:00] Three blog posts: 2 new + 1 refresh (weekly brief 11–17 Aug)

**Goal:** Ship the three blog ideas from the 11–17 Aug weekly brief. Two new posts cover underserved search intents (UAE sector hiring + skills-vs-degrees for Gulf job seekers). One refresh adds Fortune/Greenhouse global data to the existing why-cv-ignored-dubai post. All sources verified against originals; all stats checked per content guardrails.

**Files:**
- created: `content/blog/uae-sectors-hiring-2026.mdx` — new post: which UAE sectors are hiring above the national average (LinkedIn × Ministry of Foreign Trade report), operations crowding problem at 21.4%, sector vocabulary swaps for CV rewriting. Category: UAE Job Market. 6 FAQs.
- created: `public/blog/covers/uae-sectors-hiring-2026.svg` — cover image (1200×630, dark gradient, green accent)
- created: `content/blog/skills-vs-degrees-uae-cv.mdx` — new post: why Gulf job seekers should not follow global "drop your degree" advice. MoHRE skill levels 1–9, degree attestation for employment visa, how to structure a CV that leads with skills without hiding qualifications. Category: Career Advice. 6 FAQs.
- created: `public/blog/covers/skills-vs-degrees-uae-cv.svg` — cover image (1200×630, dark gradient, gold accent)
- edited: `content/blog/why-cv-ignored-dubai.mdx` — refresh: added `dateModified: 2026-08-17`, new section "This Is Not a Dubai Problem — It Is a Global One" with Greenhouse data (254 applicants/role, 412% increase, AI doom loop), added internal link to new sectors post, updated Sources line.

**Notes / risks / follow-up:**
- Idea 2 from the brief was identified as a duplicate of `why-cv-ignored-dubai` (same Khaleej Times sources, same recruiter quotes). Abdullah confirmed: refresh rather than new post.
- The skills-vs-degrees post links to labeeb.ae's degree attestation guide was deliberately avoided (GEO competitor per audit). The attestation process is stated as established fact instead.
- New posts add internal links to: `why-cv-ignored-dubai`, `uae-hiring-season-september`, `how-to-get-a-job-in-dubai-2026`, `professional-summary-examples-uae-cv`, `cv-format-uae-2026`, `expat-cv-uae-guide`, `cv-for-freshers-uae`, `ats-cv-checklist-uae`, `does-dubai-use-ats`, `/jd-match`, `/resume-checker`.
- The refreshed `why-cv-ignored-dubai` now links to `uae-sectors-hiring-2026`, creating a two-way connection.
- Blog count after this: 29 posts (27 existing + 2 new).
- All three need staging → main merge to go live. Medium syndication queued below.

**Suggested commit:** content(blog): add sector-hiring and skills-vs-degrees posts, refresh why-cv-ignored with Greenhouse data

## [2026-08-12 23:22] Bind the Medium profile into the Organization entity graph

**Goal:** Item 2 of the post-queue list in the Medium syndication runbook, and the one part of
the Medium job that needs no browser. Syndicated Medium stories canonical back to this domain,
but nothing on this domain pointed *back* at the Medium profile — so the two surfaces were not
declared as one entity. With 10+ same-name `makemycv.*` properties competing for the bare brand
string, every owned profile bound into `sameAs` is another UAE-scoped signal that resolves this
entity rather than a European one.

**Files:**
- edited: `lib/seo.ts` — added `https://medium.com/@abdullahportfolio5` to `ORG_SAME_AS`, the
  array `organizationSchema()` spreads into the Organization node's `sameAs`. LinkedIn and
  Instagram were already there; this is a third entry, no other change.

**Judgement call worth flagging — this is a personal handle, not an org profile.**
`ORG_SAME_AS` carries a HARD RULE comment: only profiles we own and control. Abdullah owns this
one, it carries the display name "Abdullah — MakeMyCV.ae", and it publishes nothing but this
site's content — so it passes the ownership test. But it is a *personal* Medium handle rather
than a Medium publication (publications are a paid feature, decided against on 2026-08-01), and
binding a person-entity into an Organization node is not perfectly clean: if that profile ever
publishes unrelated personal writing, it muddies the org entity. Documented in an inline comment
directly above the URL, phrased so a future session knows it is the single line to remove if the
entity graph is ever tightened to org-owned profiles only. **Reversible in one line — say the
word and it comes out.**

**Also checked, no change needed:** the `og:site_name` mismatch recorded in
`makemycv-offsite-profiles-plan` is stale — every emission site (`app/layout.tsx`,
`app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `lib/seo.ts`) already uses `SITE_NAME`
= "MakeMyCV.ae". That memory note has been corrected.

**Notes / risks / follow-up:**
- **Not committed and not pushed** — Cowork cannot write the git index through this mount
  (documented failure, see project memory). The edit is in the working tree; it needs your
  `git add lib/seo.ts && git commit && git push`.
- Build risk is as close to zero as a change gets: one string literal appended to a
  `readonly string[]`. `npx tsc --noEmit` was started against the working tree but had not
  finished when this entry was written — typechecking across the Windows mount from the Linux
  VM runs at a crawl. It emitted no errors while running. Worth one `npm run build` before you
  push, purely as habit.
- The Organization node only renders where `organizationSchema()` is emitted — the marketing
  site. `app.makemycv.ae` still has no entity block of its own; that is a separate open item.

**Suggested commit:** feat(seo): bind Medium profile into Organization sameAs

---

## [2026-08-12 22:15] Share row on all blog posts

**Goal:** Blog posts had zero share affordance. Adds one to all 28, so posts can actually
circulate — the corridor guides in particular travel through diaspora jobseeker groups.

**Files:**
- created: `components/blog/SharePost.tsx` — WhatsApp · LinkedIn · X · Copy link, plus a native
  Share button that appears only where `navigator.share` exists (mobile), opening the OS sheet.
- edited: `components/SocialIcons.tsx` — added `IconWhatsAppGlyph` and `IconXGlyph` (lucide
  dropped brand icons; follows the existing currentColor glyph pattern in that file).
- edited: `app/blog/[slug]/page.tsx` — static import (Next 16 dynamic-import gotcha), placed
  after the tags block and before `AuthorBlock`. URL comes from `canonicalUrl()`, so shares point
  at production even from a local preview.

**Decisions worth keeping:**
- **No third-party widget.** AddThis/ShareThis-style embeds are tracking scripts that cost CWV
  budget and would contradict what `ResumeCheckerFAQ.tsx:20` promises about third parties. These
  are plain anchors — the three network links work with JS disabled (verified: all 28 prerendered
  HTML files contain the row).
- **WhatsApp leads the row, not LinkedIn.** The corridor audience shares in WhatsApp groups;
  LinkedIn is the right channel for the white-collar posts, not these.
- **Capability detection via `useSyncExternalStore`,** not `useEffect` + `setState` — the latter
  trips `react-hooks/set-state-in-effect` (caught by lint) and risks a hydration mismatch, since
  server and client must legitimately disagree here. Server snapshot false, client reads navigator.

**Notes / risks / follow-up:** `copyText()` is reused from `components/tools/copyText.ts`, already
in production via `CopyBreakdownButton`. **The copy button's success path is unverified in this
environment** — the Browser pane doesn't composite, so no real user-activated click is possible,
and both `clipboard.writeText` and the `execCommand` fallback reject without user activation
(`navigator.userActivation.isActive === false`). What that *did* confirm is the failure path: the
label correctly stays "Copy link" rather than falsely claiming "Copied". Worth one manual click on
a real device. Build ✅, tsc ✅, lint ✅ (2 warnings, pre-existing, at cap).

**Suggested commit:** feat(blog): share row on all posts — WhatsApp, LinkedIn, X, copy link

---

## [2026-08-12 20:36] Nepal corridor guide — new post + cluster de-orphaning

**Goal:** "Start the Nepal guide." Adds the fourth corridor post (after India, Philippines,
Kenya/Nigeria) and closes the largest uncovered source market in the blog. Ran the full CLAUDE.md
blog pipeline: dedup against `origin/main` first, every statistic verified against its source URL
before drafting, then build + `seo-reviewer`.

**Files:**
- created: `content/blog/cv-for-dubai-jobs-from-nepal.mdx` — 2,332 words (Velite-computed, 9 min
  read), 6 FAQs mirrored verbatim
  to the visible body. Differentiated from the sibling corridor posts by Nepal-only mechanics:
  Bikram Sambat → Gregorian date conversion, passport-transliteration consistency, Shram Swikriti
  timing, the 4-step attestation chain, and the NPR 10,000 agency fee cap.
- created: `public/blog/covers/cv-for-dubai-jobs-from-nepal.svg` + `.png` (rendered via
  `scripts/render-og-covers.mjs` — the PNG is the og:image, make sure `git add` catches both).
- edited: `content/blog/expat-cv-uae-guide.mdx` — new 🇳🇵 Nepali Expats section under
  "Expat-Specific Tips by Nationality"; `dateModified` bumped to 2026-08-12 (real content added).
- edited: `content/blog/first-time-ofw-cv-uae.mdx`, `content/blog/cv-for-dubai-jobs-from-kenya-nigeria.mdx`
  — one sibling cross-link sentence each. `dateModified` deliberately NOT bumped: a single added
  link is not a refresh, and over-signalling freshness on trivial edits is bad practice.

**Source corrections made — do not reintroduce:**
- The UAE MoFA Kathmandu attestation page (`mofa.gov.ae/en/missions/kathmandu/services/attestation-information`)
  **404s.** A search-result snippet quoted it as though live; it was not cited. The attestation chain
  in the post rests on the HCCH status table instead.
- Apostille non-membership was confirmed by reading the **HCCH status table for the 1961 Convention
  directly** (neither Nepal nor the UAE is a contracting party) rather than trusting the
  attestation-agency blogs that dominate this SERP.
- The first draft said the UAE "is now the leading destination" for Nepali labour migration on the
  strength of one Nepali month of permits that **combined new and renewed**. Renewals track the
  resident workforce, not fresh departures, so that overstated the claim. Now bound to its window
  (Mangsir 2081) with the new+renewed caveat stated inline.
- `myrepublica.nagariknetwork.com` returns 403 to bots — the DoFE figures are linked via the CESLAM
  mirror, which was actually fetched and read.

**Notes / risks / follow-up:** `seo-reviewer` returned 0 BLOCKER, 4 SHOULD FIX, 5 NICE — all applied.
Its one structural finding is worth carrying forward: the corridor cluster shares ~18% verbatim
body copy (the "What to change", "ATS reality check" and fraud blocks are near-identical across
posts). Reduced in this post, but it compounds with every corridor guide added and degrades AI
extraction — worth a cluster-wide differentiation pass before a fifth corridor post is written.
Build ✅, lint ✅ (2 warnings, pre-existing, at the `--max-warnings=2` cap). Left uncommitted for
Abdullah's review.

**Suggested commit:** content(blog): Nepal corridor CV guide + de-orphan the corridor cluster

---

## [2026-08-11 12:10] Ship the orphaned-post internal links + clear banned claims in the cluster

**Goal:** Push the three blog edits that had been sitting uncommitted since 10 Aug — 5 internal
links added to fix two orphaned posts (`cv-maker-dubai`, 0 inbound; `mohre-cv-format-uae`, 0
inbound, and the **#2 page site-wide by Google clicks**). Per CLAUDE.md, blog MDX changes must
pass the `seo-reviewer` subagent before committing. It ran twice: once on the original diff, once
to verify the fixes. Round 1 returned 0 BLOCKER / 5 SHOULD FIX; round 2 confirmed all 5 resolved
and caught a real BLOCKER unrelated to content (see below).

**Files:**
- edited: `content/blog/how-to-make-cv-for-job-in-uae.mdx` — MOHRE anchor reworded: the old setup
  ("Seen the phrase in a job ad?") contradicted the target post, which says the phrase comes from
  job seekers and CV services, not employer ads. Also de-banned a `[7 Seconds. That's It.]` anchor.
- edited: `content/blog/cv-format-uae-2026.mdx` — Dubai link pulled out of the conversion block
  (it read as a link to the tool but lands on an article, and claimed a Dubai-specific build
  config that does not exist) and re-placed as an editorial line after the Quick Reference list.
- edited: `content/blog/how-to-get-a-job-in-dubai-2026.mdx` — **removed a banned claim**:
  "UAE recruiters spend roughly 7 seconds on an initial CV scan… In those 7 seconds". Guardrail 3
  forbids this in advice content (US eye-tracking data, not UAE). Also "British or South Asian
  resumes" → CVs, per the CV-not-resume rule.
- edited: `content/blog/cv-maker-dubai.mdx` — **added to scope deliberately.** This change points
  3 new internal links at it, and it carried both banned patterns at once: an H2 reading
  "The 7-Second Reality in Dubai" plus "The widely-cited TheLadders study… around seven seconds"
  — the exact US→Gulf market conflation CLAUDE.md calls out by name. Promoting a page before
  cleaning it is the wrong order. H2 renamed, the TheLadders sentence deleted, `[7-second guide]`
  anchor reworded.
- edited: all four — `dateModified` → `2026-08-11`. One had none at all (so sitemap `lastmod` and
  Article `dateModified` were reporting 30 Mar for a page edited today); the other three were
  bumped from `2026-08-04` so the linked cluster is consistent. **No `date:` was rewritten.**

**Result:** Velite validates all four. `npm run build` passes. Banned-claim sweep across
`content/blog/` is clean apart from the dedicated `7-seconds-thats-it` post and one other file
(both flagged below). Link topology: `cv-maker-dubai` 0 → 3 inbound, `mohre-cv-format-uae` 0 → 2.

**Notes / risks / follow-up:**
- **NEAR-MISS, caught by the reviewer — `public/static/cv-photo-amira.jpg` was deleted from the
  working tree.** `velite.config.ts:76` sets `output.assets: 'public/static'` with `clean: true`,
  so `npx velite build --clean` wipes that directory — and this hand-placed homepage hero
  headshot lives inside it. `components/home/CvPhotoCard.tsx:38` still references it, rendered on
  `/` via HeroSection. Restored with `git checkout`. **Nothing shipped broken** — production still
  served it 200 throughout, because every commit this session staged explicit paths rather than
  `git add -A`. Plain `npm run build` does NOT delete it; only the `--clean` variant does.
  A task chip is open to move the asset out of Velite's output dir permanently — until then,
  check `git status` for a `D public/static/…` line after any `velite build --clean`.
- **Still carrying banned claims, NOT fixed here (out of scope, needs a decision):**
  `content/blog/7-seconds-thats-it.mdx` — the cluster hub. Title, excerpt and body all assert the
  7-second figure plus an unsourced "300–800 applications" UAE claim. These four edits raise its
  inbound prominence, so it matters more now. Retiring vs refreshing it is the open decision
  already noted in the 10 Aug entry (six posts link to it — a 301 is not a one-file change).
  `content/blog/professional-summary-examples-uae-cv.mdx:19` — "When a recruiter spends just 7
  seconds scanning your CV". Straightforward one-line fix, unrelated to this change.
- **NICE items not actioned:** `how-to-get-a-job-in-dubai-2026` has no `faqs:` and no FAQ section
  at all (pipeline step 4 wants 5–7) on a 3,114-word featured pillar, and still carries a
  `"how to get a job in dubai 2025"` tag. `cv-maker-dubai` has 4 FAQs vs the 5–7 guideline.
  `cv-maker-dubai` links out but never back to `cv-format-uae-2026` — one reciprocal link would
  pass equity to the money page.

**Suggested commit:** content(blog): link orphaned posts, strip banned 7-second claims from the cluster

---

## [2026-08-11 11:20] Self-host all fonts — take Google off the build path

**Goal:** The staging preview build failed (`dpl_BzJVro4NZeJJofGcyzh5wMdmdshK`). Root cause was
NOT the committed code — that commit changed one markdown file. `next/font/google` fetches from
fonts.gstatic.com **at build time** and bakes the resolved URLs into Vercel's build cache; Google
rotates those hashed URLs, so the restored cache asked for three Plus Jakarta Sans woff2 files
that returned **404**, cascading into module-not-found and `npm run build` exit 1. The identical
commit deployed fine to production seconds later because it restored a different, not-yet-stale
cache. A clean local build also passed — proving stale cache, not code.

Left alone, this recurs: Vercel restores the preview cache from the last successful staging
deployment, which is the same poisoned one. It can equally hit a **production** deploy — nothing
about the mechanism is preview-specific. For a site whose revenue depends on shipping, a
third-party network dependency on the deploy path is the actual defect. Self-hosting removes it.

**Files:**
- created: `app/fonts/*.woff2` — 7 files, 200 KiB total, latin subset, pulled from the Google
  Fonts CSS API. Inter / Bricolage Grotesque / JetBrains Mono / Plus Jakarta Sans are VARIABLE
  fonts — Google returns one byte-identical file per family regardless of weights requested
  (verified by md5), so one file each covers the full range. IBM Plex Mono is static: 3 files.
- created: `app/fonts/site.ts` — Inter, Bricolage, JetBrains Mono via `next/font/local`
- created: `app/fonts/blog.ts` — Plus Jakarta Sans, IBM Plex Mono (blog index only)
- edited: `app/layout.tsx` — imports from `@/app/fonts/site`; the three inline `next/font/google`
  loaders removed. Same CSS variables, same weights.
- edited: `app/blog/fonts.ts` — thin re-export of `@/app/fonts/blog`, so the path referenced by
  `docs/blog-redesign-notes.md` still resolves

**Result:** `npm run build` clean from a wiped `.next`, `tsc` clean, lint at 2 pre-existing
warnings. **Zero `fonts.gstatic.com` / `fonts.googleapis.com` references anywhere in the build
output** — the build is now hermetic for fonts. Emitted font files dropped 35 → 7.
Verified in a real browser (`document.fonts`, computed `font-family`): homepage body resolves to
`inter`, H1 to `bricolage`, mono to `jetbrainsMono`; blog index H1 to `plusJakarta`; all faces
`status: loaded`, zero errors.

**Notes / risks / follow-up:**
- **Caught and fixed mid-change:** declaring all five faces in one module made *every route*
  preload the two blog-only faces — 4 extra files, ~72 KiB, on pages that never render them.
  next/font preloads per-module, so the split into `site.ts` / `blog.ts` is load-bearing, not
  organisational. Verified after the split: homepage preloads 3 files, blog index 7, blog posts 3.
  Both font modules carry a comment saying so; do not merge them.
- **Design decision deliberately NOT touched.** Dropping the two blog faces would have fixed the
  build too, and was considered — but `docs/blog-redesign-notes.md` records the dark blog "island"
  and this type pairing as user-confirmed. Reverting an approved design as a side effect of a
  build fix would have been the wrong trade.
- `adjustFontFallback: "Arial"` on the sans faces reproduces the metric-adjusted fallback that
  next/font/google generated automatically — confirmed present in the browser as
  `"inter Fallback"` / `"plusJakarta Fallback"`, so CLS behaviour is unchanged. The mono faces opt
  out (Arial metrics are wrong for monospace) and use an explicit monospace stack.
- **Still worth doing regardless:** the poisoned cache on the staging lineage. This change makes
  it harmless, but a cache-cleared redeploy is still the clean way to retire it.
- Fonts now live in git. They are static assets that do not change; refresh instructions are in
  `app/fonts/site.ts` if a family is ever intentionally swapped.

**Suggested commit:** fix(build): self-host fonts so builds stop depending on Google at build time

---

## [2026-08-11 10:05] Sitelinks fix — brand the homepage title, unblock /contact, trim titles

**Goal:** makemycv.ae renders as a bare title+description in Google while the unrelated
makemycv.com gets expanded sitelinks. Sitelinks are algorithmic and cannot be requested, so the
job was to remove every technical reason Google would withhold them and make titles good enough
to serve as sitelink labels. Audit found the nav/sitemap/canonical theories were all dead ends —
those are clean. The real defect was that **the homepage title carried no brand token at all**.

**Files:**
- edited: `lib/seo.ts` — `buildPageMetadata()` gains `keywords` and `titleAbsolute`. `keywords` exists so no page needs the spread-and-override pattern that let `<title>` and `og:title` drift; `titleAbsolute` emits `title: {absolute}` for the homepage
- edited: `app/page.tsx` — title → `MakeMyCV.ae — Free ATS CV Builder for UAE Jobs` via `titleAbsolute`. Replaced the block comment, which asserted the layout template appends " | MakeMyCV.ae" to this page — it does not, and that false claim is what hid the bug
- edited: `app/contact/page.tsx` — dropped `index: false`; title → `Contact Us`; added BreadcrumbList
- edited: `app/sitemap.ts` — added `/contact` (41 → 42 URLs)
- edited: `app/jd-match/page.tsx`, `app/resume-checker/page.tsx` — call `buildPageMetadata` directly instead of spreading it; fixes the jd-match `<title>`/`og:title` mismatch at the pattern level
- edited: titles trimmed — `app/resignation-letter-generator`, `app/cv-examples-uae`, `app/gratuity-calculator`, `app/notice-period-calculator`, `app/annual-leave-calculator`, `app/templates`, `app/blog`, `app/about`, `app/author/makemycv-team` — all now render ≤60 chars
- edited: descriptions rewritten to ≤155 — `jd-match` (213→142), `cv-examples-uae` (228→152), `resignation-letter-generator` (209→151), `gratuity-calculator` (157→146)
- edited: BreadcrumbList added to `app/about`, `app/contact`, `app/support`, `app/privacy`, `app/author/makemycv-team` (was 10 of 15 routes, now 15 of 15)
- edited: `app/support/page.tsx` — title → `Support This Project`; H1 → "Buy me a karak" + plain subline; BreadcrumbList. **URL unchanged at /support** — no slug change, no redirect
- edited: `components/TipJar.tsx` — h3 and primary CTA → "Buy me a karak". Only rendered on /support, so blast radius is one page
- edited: `components/Navbar.tsx` — `/support` removed from primary nav
- edited: `components/Footer.tsx` — `/support` anchor text → "Support This Project", moved to end of Pages column

**Result:** `npm run build` passes, `tsc --noEmit` clean, lint at 2 pre-existing warnings (cap 2).
Verified against built HTML: homepage title now `MakeMyCV.ae — Free ATS CV Builder for UAE Jobs`
(no suffix — `absolute` working); `/contact` is `index, follow`; zero titles >60; zero
descriptions >155; jd-match `<title>` and `og:title` identical; 5/5 new BreadcrumbLists present;
`/support` appears 0× in nav, 2× in footer.

**Notes / risks / follow-up:**
- **OPEN QUESTION — "Builder" vs "Maker" in the homepage title.** The approved string uses
  "Builder". The comment block previously on `app/page.tsx` records a 2026-08-10 Search Console
  finding that argues the opposite: `cv maker for dubai jobs` converts at 20%, `uae cv maker free`
  at 10.7%, and nothing ranking on this page says "builder". Shipped as approved, but
  `MakeMyCV.ae — Free ATS CV Maker for UAE Jobs` would satisfy both the brand-token fix and that
  finding. One-word change if Abdullah wants it.
- **Sitelinks remain algorithmic.** Nothing here requests them. This removes obstacles and
  improves label quality; it does not guarantee sitelinks appear, and there is no markup that can.
- **Deliberately NOT done:** `WebSite.potentialAction` / sitelinks searchbox — Google deprecated
  that rich result in late 2024, so it would be dead markup. Homepage internal links to
  /blog, /about, /support were skipped per instruction (weak causal link, body-copy churn).
- **Post-download tip prompt — insertion point identified, not built.** See the report; the CV
  download itself lives in `makemycv-app`, not this repo.
- `TipJar`'s `markTipped()` writes `mmcv_tipped_at` to localStorage but **nothing reads it**. Any
  post-download prompt must add that read, or it will re-prompt people who already tipped.
- **Follow-up commit `9803fcb`** — the first pass also changed TipJar's `<h3>` to "Buy me a karak",
  which put three identical CTAs (H1, h3, button) in one viewport. Heading reverted to
  "Support a free tool"; H1 and button keep the karak copy as specified. Caught on visual review
  of the live page, not by the build.

**Suggested commit:** fix(seo): brand the homepage title, unblock /contact, trim titles for sitelinks
(shipped as `4ff03ef`, plus copy follow-up `9803fcb`)

---

## [2026-08-11 09:40] Release — fast-forward main to staging (analytics + money-page titles)

**Goal:** Production was serving older code than staging: the live homepage title
(`Free CV Builder for UAE Jobs`) did not match staging's build output. Reconcile the two so the
SEO work in the next entry lands on a known baseline rather than on top of an unknown drift.

**Files:** none edited — release only. `origin/main` fast-forwarded `3478f64` → `7fa1749`.
Shipped two commits:
- `da61875` chore(analytics): scope GTM to production env + rewrite money-page titles
- `7fa1749` fix(analytics): dispatcher pushes to dataLayer instead of undefined gtag

Areas touched: config (`app/layout.tsx`, `.env.example`), components (`app/page.tsx` + 5 money
pages), lib (`lib/analytics.ts`, new), docs (`COWORK_CHANGELOG.md`). **No dependency changes** —
no `package.json`, no lockfile, no CI, no auth.

**Result:** Pushed via `git push origin staging:main` (no checkout, so the uncommitted working
tree was never touched). Deploy live in ~45s; homepage title confirmed as
`Free CV Maker for UAE Jobs — Dubai CV Format`, matching the staging build exactly.

**Notes / risks / follow-up:**
- **`.env.example` was the only exception-list file touched.** Docs-only: adds an empty
  `NEXT_PUBLIC_GTM_ID=` key plus comments. The comments name `GTM-5H2LMVJT` and `G-8MWPD87FJH`,
  neither of which is a secret — GTM container and GA4 measurement IDs are public by design, and
  `GTM-5H2LMVJT` was already being served in production HTML. Confirmed with Abdullah before merge.
- **Three blog MDX edits were deliberately left uncommitted** and did NOT ship:
  `cv-format-uae-2026`, `how-to-get-a-job-in-dubai-2026`, `how-to-make-cv-for-job-in-uae` (the
  orphaned-post internal-linking work from the 10 Aug entry). Still sitting in the working tree.
  They need the `seo-reviewer` subagent run on them before they can be committed, per CLAUDE.md.
- Fast-forward only — `main` had no commits staging lacked, so no merge commit and no divergence.

**Suggested commit:** n/a — release merge, no new commit created

---

## [2026-08-10 20:12] Fix three orphaned posts — link cv-maker-dubai and mohre-cv-format-uae

**Goal:** The Bing Webmaster Tools AI Search Queries export (10 Aug) prices the `we build cv`
**Creation** intent at ~388 total citations with MakeMyCV holding only **12.37%** — the highest
commercial-value intent in the dataset and one of our weakest shares. A repo-wide internal-link
audit found that the asset for that intent, `cv-maker-dubai`, has **zero inbound internal links**
— as does `mohre-cv-format-uae`, which is the **#2 page site-wide by Google clicks** (3 of 208 in
July). Serves the 90-day objective **AI citation share**. Note this supersedes the standing GEO
recommendation to "build a dedicated CV maker page": the page already existed, it was just orphaned.

**Files:**
- edited: `content/blog/cv-format-uae-2026.mdx` — 2 links added: `/blog/cv-maker-dubai` in "The Fastest Way to Get Your UAE CV Right"; `/blog/mohre-cv-format-uae` in "Why UAE CV Format Is Different", framed on that post's own thesis that no official ministry template exists
- edited: `content/blog/how-to-make-cv-for-job-in-uae.mdx` — 2 links added: `/blog/cv-maker-dubai` in "Build It in Five Minutes"; `/blog/mohre-cv-format-uae` in "Step 2 — Write the Header"
- edited: `content/blog/how-to-get-a-job-in-dubai-2026.mdx` — 1 link added: `/blog/cv-maker-dubai` in "Step 1: Get Your CV Right", alongside the existing cv-format-uae-2026 link

**Result:** `cv-maker-dubai` 0 → 3 inbound · `mohre-cv-format-uae` 0 → 2 inbound. `npm run build`
passes (Velite 1.96s, compiled 14.4s, all 27 blog routes prerendered). Diff is 5 insertions /
5 deletions — single-line appends only, no frontmatter touched, no line-ending churn.

**Notes / risks / follow-up:**
- **Zero organic-traffic risk.** Neither format page earned a single Google click in July; only `mohre-cv-format-uae` (3) and `best-cv-writers-uae` (2) earned anything at all. This can only add link equity.
- **Third orphan left alone deliberately.** `how-to-make-cv-for-job-in-dubai` still has 0 inbound links. Its UAE twin has 9, so link topology has already picked a winner. Differentiate or 301 — needs Abdullah's decision, not a unilateral edit.
- **Do NOT act on the `UAE CV format` 4.87% citation share yet.** `uae-cv-format-guide` was retired 5 Aug (commit `2c3bf7f`), five days before that measurement, so the number is likely a page mid-transition rather than a content fault. Control case: `UAE resume format`, which has no retired twin, sits at a healthy 27.64%. Re-measure in the next Bing export before restructuring the cluster.
- **Correction to project notes:** `7-seconds-thats-it` was recorded as having no inbound links. It has **six** (`cv-maker-dubai`, `cv-vs-resume-uae`, `dubai-cv-vs-abu-dhabi-cv`, `how-to-get-a-job-in-dubai-2026`, `how-to-make-cv-for-job-in-uae`, `professional-summary-examples-uae-cv`). Retiring it — the open guardrail-violation decision — means editing six files first, not a simple 301.
- **Housekeeping:** a stale git worktree at `.claude/worktrees/great-zhukovsky-4d9c54/` holds a pre-guardrail-fix copy of `content/blog/` and pollutes repo-wide greps. Worth pruning.
- Not committed. On `staging`; push is Abdullah's.

**Suggested commit:** `fix(blog): link orphaned cv-maker-dubai and mohre-cv-format-uae from three hub posts`

---

## [2026-08-10 19:25] Fix the [data-event] dispatcher — it has never fired a single event

**Goal:** The revised 10 Aug analytics brief states that `window.gtag` is undefined on this site
(verified against the live DOM). That is not a curiosity — it means the delegated `[data-event]`
click dispatcher in `app/layout.tsx` has been dead code since the day it shipped. It guarded on
`typeof window.gtag !== 'function'` and returned early on **every** click. All **21** CTA call
sites across **17** distinct event names recorded nothing. Serves **trustworthy metrics before
monetisation**: this is the reason §4 of the brief found "zero custom events" in GA4.

**Root cause.** GA4 here is delivered by GTM, not by a direct gtag install. The global `gtag()`
function comes from the *manual* gtag.js install snippet —
`function gtag(){dataLayer.push(arguments)}` — which this site has never run. GTM injects
gtag.js but never defines that wrapper. So `window.gtag` is permanently undefined and every
call through it is a no-op. The old code comment claiming gtag was "exposed by GTM's GA4 tag"
was simply wrong, and that wrong assumption is what hid this.

**Files:**
- created: `lib/analytics.ts` — SSR-safe `track(event, params)` helper that pushes to the GTM
  dataLayer. No-ops during SSR and when the container is absent (localhost/preview per §1, or
  an ad blocker). Carries the full explanation so this cannot be reintroduced.
- edited: `app/layout.tsx` — dispatcher now pushes `{ event, ...params }` to `window.dataLayer`
  instead of calling `window.gtag`. Same `data-*` → snake_case parameter mapping as before; the
  17 existing event names are unchanged.

**Verified by executing the real code, not by inspection.** The dispatcher source was lifted
from `app/layout.tsx` and run against a DOM stub with **no `window.gtag` defined** — production
conditions. Direct A/B of the committed version against this one:

```
BEFORE (da61875)  events recorded: 0
AFTER  (this)     events recorded: 1
```

Also asserted: the event name is forwarded as the `event` key (what a GTM Custom Event trigger
matches on), `data-cta-location` → `cta_location` mapping works, non-`data-` attributes are
excluded so no `href` leaks into a parameter, a bare CTA with no extra params still emits, and
a click on a non-CTA element pushes nothing.

**Notes / risks / follow-up:**
- 🔴 **THIS IS ONLY HALF THE PIPELINE.** A `dataLayer.push` with no matching **Custom Event
  trigger + GA4 Event tag inside container `GTM-5H2LMVJT`** goes nowhere. The code will look
  correct, the build passes, and GA4 stays empty. The container work is §4a/§4 and needs GTM
  edit rights. **Until those tags exist and the container is PUBLISHED, this change moves the
  events from "silently dropped in the browser" to "sitting in the dataLayer, unread".** That
  is progress, not a fix.
- The 17 event names needing GTM triggers: `resume_checker_cta_click`, `navbar_ats_checker_click`,
  `jd_match_cta_click`, `home_hero_cta_click`, `home_how_it_works_cta_click`,
  `home_template_card_click`, `templates_page_use_template_click`, `templates_page_endcap_click`,
  `blog_cta_click`, `cv_examples_cross_link_click`, `gratuity_cross_link_click`,
  `notice_cross_link_click`, `leave_cross_link_click`, `resignation_cross_link_click`,
  `resignation_download_click`, `tipjar_kofi_click`, `tipjar_paypal_click`.
- **This changes the §4 naming decision.** The earlier call was "add canonical `cta_click`
  names, keep the bespoke ones during a transition, so existing reports don't break". There are
  no existing reports — these names have never produced a row. There is nothing to protect, so
  §4 should migrate straight to the canonical scheme rather than run both.
- `track()` is currently unused by design; it is the transport §4 will build on. The inline
  dispatcher cannot import it (it is a raw `<Script>` string), so the dataLayer push is
  duplicated there deliberately.
- `npm run build` and `npm run lint` pass (2 warnings, both pre-existing in blog files).

**Suggested commit:** `fix(analytics): dispatcher pushes to dataLayer instead of undefined gtag`

---

## [2026-08-10 18:40] Scope the Google tag to production + rewrite titles/meta on 6 money pages

**Goal:** Two items from the 10 Aug GA4 analytics brief (§1 and §5). §1 stops localhost and
Vercel preview deployments polluting the production GA4 property — the audit found ~32 views
from `localhost` plus five rogue `makemycv-site-*.vercel.app` hostnames over 28 days, and
Google's Tag Diagnostics rated the tag "Needs Attention" partly for it. Serves **trustworthy
metrics before monetisation**. §5 attacks the highest-ROI SEO gap available: the site ranks
1.0–1.7 for `dubai resume maker`, `cv maker uae format` and `dubai format cv maker free` and
earns **zero clicks** on all of them. That is a snippet problem, not a ranking problem.

**Files:**
- edited: `app/layout.tsx` — GTM container id now read from `NEXT_PUBLIC_GTM_ID` instead of
  being hard-coded. Both the head `<Script>` and the `<body>` `<noscript>` iframe are gated on
  it, as is the `data-event` delegated dispatcher (without a container there is no `gtag` for
  it to call). Value is format-guarded with `/^GTM-[A-Z0-9]+$/` because it is interpolated into
  an inline `<script>`.
- edited: `.env.example` — documents `NEXT_PUBLIC_GTM_ID` with an **empty** value and an
  explicit warning to keep it empty locally.
- edited: `app/page.tsx`, `app/templates/page.tsx`, `app/resume-checker/page.tsx`,
  `app/gratuity-calculator/page.tsx`, `app/notice-period-calculator/page.tsx`,
  `app/annual-leave-calculator/page.tsx` — title + meta description rewrites.

**IMPORTANT — the brief's §1 was factually wrong, and following it literally would have taken
analytics down.** It said to replace a hard-coded `G-8MWPD87FJH` with `NEXT_PUBLIC_GA_ID`.
There is no GA4 measurement id anywhere in this codebase. The site loads **GTM container
`GTM-5H2LMVJT`**, and GA4 is configured *inside* that container. Feeding a `G-` id into the
GTM snippet requests a container that does not exist, and every Google analytic on the site
dies silently. The variable is therefore `NEXT_PUBLIC_GTM_ID`, not `NEXT_PUBLIC_GA_ID`.

**Title changes** (rendered length includes the layout's ` | MakeMyCV.ae` suffix, 14 chars;
all six now clear 60, three did not before):

| Page | Was | Now | Rendered |
|---|---|---|---|
| `/` | Free CV Builder for UAE Jobs | Free CV Maker for UAE Jobs — Dubai CV Format | 58 |
| `/templates` | ATS-Friendly CV Templates for UAE Jobs | Free CV Templates UAE — 10 ATS-Ready Formats | 58 |
| `/resume-checker` | Free ATS Resume Checker for UAE Jobs | Free ATS CV Checker — Dubai & UAE Jobs | 52 |
| `/gratuity-calculator` | UAE Gratuity Calculator — Free End-of-Service Estimate | Free UAE Gratuity Calculator — End of Service | 59 (was 68) |
| `/notice-period-calculator` | UAE Notice Period Calculator — Free, Under Labour Law | Free UAE Notice Period Calculator | 47 (was 67) |
| `/annual-leave-calculator` | UAE Annual Leave & Leave Salary Calculator — Free | Free UAE Annual Leave & Salary Calculator | 55 (was 62) |

Two deliberate wording calls: **"Maker" not "Builder"** on the homepage, because every
converting query uses "maker" (`cv maker for dubai jobs` 20% CVR, `uae cv maker free` 10.7%,
`dubai cv maker free` 5.45%) and nothing that ranks says "builder"; and **"CV Checker" not
"Resume Checker"**, which brings the title in line with house style — the page's own quick
answer already said "free ATS CV checker", so the title was the odd one out. The
`/resume-checker` **route is unchanged**; renaming it would need a 301 and was out of scope.
Brand-name positioning was left alone per `makemycv-brand-disambiguation`.

The three calculator descriptions lost their inline `(Federal Decree-Law No. 33 of 2021)`
citation **only because at ~200–230 chars they were truncated before it ever displayed**. The
citation still ships in the visible body, the quick answer and the FAQPage schema, which is
what actually carries it for AI citation.

**Notes / risks / follow-up:**
- **Abdullah must set `NEXT_PUBLIC_GTM_ID = GTM-5H2LMVJT` in Vercel → Settings → Environment
  Variables, scoped to Production ONLY** (leave Preview and Development unchecked). Until he
  does, the next production deploy ships with **no analytics at all**. Verify GA4 → Realtime
  within ~60s of that deploy; if the var is missing there is no error, just silence.
- Verified both directions locally rather than assuming: with the var **unset**, 0 of the
  prerendered HTML files reference `googletagmanager` and there are 0 `dataLayer` references;
  with it set to `GTM-5H2LMVJT`, all 16 carry the tag with the correct container, the noscript
  iframe intact, and no `G-` measurement id leaked into the bundle.
- `npm run build` passes. Title lengths checked programmatically, not by eye.
- The Vercel preview-domain suggestions in GA4 will stop regenerating once this is deployed and
  the previews stop carrying the tag. Do not accept them in the meantime.
- Not done this session, deferred by agreement: §3 (404/bot middleware) and §4 (product event
  instrumentation). See the open items in the session summary.

**Suggested commit:** `chore(analytics): scope GTM to production env + rewrite money-page titles`

---

## [2026-08-10 08:57] Weekly blog batch: 2 new UAE Job Market posts + can-chatgpt-write-cv refresh

**Goal:** Ship the 3 ideas from the 3–10 Aug weekly brief. Dedup check caught that Idea 2
duplicated an existing post, so it became a refresh instead of a new slug — protecting the
existing post's rankings rather than cannibalising them. Serves **organic acquisition** and
**AI/LLM citability** (every stat sourced and dated, FAQ + FAQPage schema on all three).

**Files:**
- created: `content/blog/why-cv-ignored-dubai.mdx` — new post on the 2026 UAE hiring
  contraction and application-volume problem. Naukrigulf Hiring Index salary-band data +
  on-record recruiter quotes (Khaleej Times, 7 Aug 2026). Deliberately scoped AWAY from ATS
  mechanics and links out to does-dubai-use-ats / ats-cv-checklist-uae instead, to avoid
  cannibalising them.
- created: `content/blog/uae-hiring-season-september.mdx` — new evergreen-seasonal post on the
  July 2026 PMI hiring restart and the August-prep / September-apply window. Refreshable each
  August with new PMI figures.
- edited:  `content/blog/can-chatgpt-write-cv.mdx` — refreshed with Aug 2026 HireRight/YouGov
  Gulf employer research. Added "What Gulf Employers Actually Think" + "The Red Line: What the
  Gulf Verifies" sections and 4 new FAQs. `dateModified: 2026-08-10` set; `date` left at
  2026-07-04 per CLAUDE.md refresh convention.
- created: `public/blog/covers/why-cv-ignored-dubai.svg`
- created: `public/blog/covers/uae-hiring-season-september.svg`
- edited:  `CLAUDE.md` — added a "Blog content pipeline" section so Claude Code follows the same
  dedup / stat-verification / guardrail / FAQ steps as Cowork's `makemycv-blog-ship` skill. Docs
  only, no build impact.

**Notes / risks / follow-up:**
- 🔴 **GUARDRAIL FIX (approved by Abdullah this run):** can-chatgpt-write-cv previously carried
  an FAQ "What is the 7-second rule for CVs?" answering "recruiters spend roughly 6–8 seconds",
  and a body link reading "the seven seconds you actually get". That is the US eye-tracking claim
  the content guardrails say to keep OUT of advice content — and it was in FAQPage schema, so it
  was the version LLMs and Google quoted. Both instances removed and replaced with a
  UAE-defensible FAQ ("Can employers tell if your CV was written by AI?").
- Side effect: this removed the only internal link into `7-seconds-thats-it`. That post remains
  flagged in the guardrails as a live violation worth retiring or rewriting — **still open.**
- **3 corrections made to the source brief during verification** (do not re-introduce):
  1. The "many screening systems still prioritise keywords over actual capability" line is a
     paraphrase, not a quote. Actual quote used instead.
  2. The "64% of Saudi employers view AI positively" figure is NOT published as 64% — the source
     says "nearly two-thirds". Written as "nearly two-thirds".
  3. Most HireRight/YouGov figures are **Saudi**, not UAE. Only 42% (promotion) / 31%
     (termination) are UAE. Each figure is now labelled with its market in a table.
- HireRight/YouGov sample size and fieldwork dates are unpublished; the post says so explicitly.
- Validated against `.claude/agents/seo-reviewer.md` checklist programmatically: frontmatter
  limits, FAQ↔body mirroring, internal-link targets, category enum, banned claims, thin sections.
  **0 blockers, 0 warnings.**
- ⚠️ **NOT COMMITTED.** git index writes fail from the Cowork mount (`.git/index.lock`:
  Operation not permitted). Run `npm run build` then commit/push from Windows.

**Suggested commit:** content(blog): add UAE hiring-market posts, refresh chatgpt-cv with Gulf employer data, drop 6-second claim

---

## [2026-08-03 12:01] Project orientation + changelog setup

**Goal:** First Cowork run with write access to this repo. Establish the accountability trail
before any code or content is touched, and reconcile the project log against what the repo
actually contains. Serves **maintainability** — every future Cowork change lands with a
reviewable record, and the project log stops under-reporting shipped work.

**Files:**
- created: `COWORK_CHANGELOG.md` — this file. The per-repo change record required by the Cowork
  project instructions.

**No other file in this repo was created, edited or deleted on this run.** Recon was read-only
(`device_list_dir` / `device_stage_files` → `Read`, plus read-only `git log` / `git status` /
`git branch`). Related non-repo writes this run: `_cowork/makemycv-project-log.md` was merged
(additive only) and `makemycv-app/COWORK_CHANGELOG.md` was created.

**Notes / risks / follow-up:**

*Branch state — the thing to know before anything else:*
- Current branch is **`staging`**. It is **6 commits ahead of `origin/main`, 0 behind**:
  `5aabea3`, `0bcf3da`, `fe7f50a`, `b2df49e`, `e363612`, `189fe08`.
- `5aabea3` (the CI workflow) is **not pushed to `origin/staging`** either — it exists only locally.
- So Sentry, the CI gate, the lint/test wiring, the privacy hardening, the `aggregateRating`
  schema policy and the velite `rehype-autolink-headings` fix are all **absent from production**.
- 🔴 **`e363612` blocks the Medium syndication programme.** Until that velite change reaches
  `main`, Medium's importer strips every heading from imported posts (it sanitises heading-level
  anchors produced by `behavior: 'wrap'`, then drops the emptied heading). Each of the 21
  remaining imports would need ~9 manual heading edits. Merging `staging` → `main` is the single
  highest-leverage action available in this repo right now.

*Working tree:*
- `git status --short` lists ~178 modified files, but `git diff --stat` is exactly symmetric
  (29,908 insertions / 29,908 deletions) and `git diff --ignore-cr-at-eol --stat` returns empty.
  This is **CRLF/LF churn from the device mount, not real drift** — `core.autocrlf` is unset.
  Do not "fix" it by committing; write LF when editing so diffs stay readable.
- Known mount limitation: `git` index writes can fail with
  `unable to unlink .git/index.lock: Operation not permitted`. Read-only git commands are reliable.

*Live-facing defects found during recon (reported, not fixed — no changes on this run):*
- `app/resume-checker/page.tsx:41` sets `image: "/og/resume-checker.png"` but `public/og/` does
  not exist. **Every OG/Twitter card for `/resume-checker` currently points at a 404.** Tracked as
  pending in `ROADMAP.md`.
- `public/llms.txt` is stale — it lists 19 of 24 blog guides (missing `adapt-indian-cv-for-uae-jobs`,
  `cv-format-uae-2026`, `mohre-cv-format-uae`, `uae-cv-format-guide`, `cv-maker-dubai`) and omits
  `/jd-match`, `/resignation-letter-generator`, `/privacy` and `/support` entirely. It also still
  features `7-seconds-thats-it` first, which is a content-guardrail violation.
- `/contact` is missing from the 14 static entries in `app/sitemap.ts`. (`/thanks` is omitted too,
  which looks deliberate.)
- `rehype-autolink-headings` remains in `package.json` after being removed from `velite.config.ts`.
  `sharp` is imported by `scripts/generate-og-image.mjs` but is not a declared dependency —
  unverified whether it resolves transitively. **Both are `package.json` changes = high-risk per
  the scoping rules; flagged for approval, not touched.**

*Documentation drift (these will mislead whoever reads them next):*
- `PROGRESS.md` — richest status record in the repo, but its newest entry is **2026-07-08**. None
  of the August work (brand mark, privacy policy, resignation generator, Sentry, CI) is logged.
- `AUDIT.md` (2026-04-24) — claims 9 blog posts, 5 templates, a live `/pricing` with a $5 Pro tier,
  no privacy policy, zero tests and no CI. **All five are now false** (24 posts, 10 templates,
  `/pricing` 301s to `/support`, privacy policy shipped, two test suites, CI live).
- `ARCH-RECON-makemycv-site.md` — claims no `.github/workflows`, no error tracking, zero tests,
  10 posts / 5 templates. All now wrong.
- `README.md` is still untouched `create-next-app` boilerplate.
- A stale duplicate checkout exists at `.claude/worktrees/great-zhukovsky-4d9c54` (older ref), and
  the `.gitignore` entry meant to cover `.claude/` is corrupted (UTF-16 fragment, matches nothing).

*Ground truth captured for future runs:*
- Next.js **16.1.6**, React 19.2.3, Tailwind v4, velite ^0.3.1. Build = `velite build && next build`.
- **24 blog posts, all `published: true`, zero drafts.** Frontmatter summary key is **`excerpt`**,
  not `description`. Categories in use: CV Tips (13) · UAE Job Market (6) · Career Advice (5).
  `ATS Guide`, `Interview Tips` and `Industry Guide` are in the enum with zero posts.
- 10 template MDX entries in `content/templates/`, all `pro: false`, with real preview PNGs.
- 17 page routes + `sitemap.xml` + `robots.txt`. **No API routes, no middleware, no database, no auth.**
- Tests: `npm test` = `test:calculators` (stress battery) + `test:resignation`. Neither is wired
  into `build`; CI runs them.
- Observability: Sentry (traces off, PII off, replay off, aggressive `beforeSend` scrubbing),
  `@vercel/analytics`, `@vercel/speed-insights`, GTM `GTM-5H2LMVJT`. **No PostHog, no Plausible.**

**Suggested commit:** `docs(cowork): add COWORK_CHANGELOG.md and record the orientation run`

## [2026-08-25 18:15] Blog→app funnel: early CTAs + expat link fix

**Goal:** Connect AIO citation wins to product conversions. The 4 posts optimised for AIO extractability had their only CTA in the bottom 13–25% of the page. AIO visitors read the cited section and leave before seeing a product link.

**Files:**
- edited: `content/blog/expat-cv-uae-guide.mdx` — fixed CTA link from `makemycv.ae` (marketing site, 7s avg engagement) → `app.makemycv.ae` (product). Was the only blog post with this wrong link. Also added inline CTA after "What to Include" section (line 101, 45% depth).
- edited: `content/blog/cv-for-freshers-uae.mdx` — added inline CTA after structure list (line 45, 38% depth). Previous first CTA was at 98% (last line).
- edited: `content/blog/cv-format-uae-2026.mdx` — added inline CTA after 9-section structure (line 92, 40% depth). Previous first CTA was at 77%.

**Notes / risks / follow-up:**
- `should-cv-have-photo-uae.mdx` already had 2 CTAs with first at 64% — no change needed.
- CRLF line endings: same note as prior entry — sed inserts LF; git autocrlf normalises on commit.
- App subdomain (`app.makemycv.ae`) is still untracked in GA4 — these CTAs generate traffic we currently cannot measure. GA4 Phase 0 + Phase 1.3 from the GA4 audit must ship.

**Suggested commit:** `content(blog): add early inline CTAs on AIO-cited posts + fix expat link`

## [2026-08-25 18:45] Tier 1 Dubai anchoring — 5 blog post titles + opening paragraphs

**Goal:** Bing AI Search Queries Report shows 11.5× citation share for "Dubai" vs "UAE" framing on identical intent (56.25% vs 4.87%). Tier 1 adds "Dubai &" alongside existing "UAE" in titles — no keyword coverage lost, stronger AI retrieval signal gained.

**Files:**
- edited: `content/blog/cv-for-freshers-uae.mdx` — title: "CV for Freshers in Dubai & the UAE…", opening paragraph leads with "Dubai CV", added "cv for freshers dubai" and "first job cv dubai" to tags
- edited: `content/blog/adapt-indian-cv-for-uae-jobs.mdx` — title: "How to Adapt Your Indian CV for Dubai & UAE Jobs" (opening already led with Dubai)
- edited: `content/blog/professional-summary-examples-uae-cv.mdx` — title: "Professional Summary Examples for Dubai & UAE CVs…", excerpt updated, opening sentence anchored to "Dubai recruiter"
- edited: `content/blog/first-time-ofw-cv-uae.mdx` — title: "First-Time OFW CV for Dubai & UAE Jobs…" (opening already led with Dubai)
- edited: `content/blog/best-cv-writers-uae.mdx` — title: "Best CV Writers in Dubai & UAE…", opening sentence changed from "Best CV writers in UAE" to "Best CV writers in Dubai"

**Notes / risks / follow-up:**
- URLs/slugs unchanged — title is a ranking signal, slug is a URL. Different jobs.
- CRLF note: same as prior entries.
- Tier 2 (swap UAE → Dubai entirely on 4 more posts) is parked until September Bing AI Performance Report shows Tier 1 impact.
- No `dateModified` changes on these posts — the content substance hasn't changed, only the title/meta framing. Update `dateModified` only when body content is materially revised.

**Suggested commit:** `content(blog): Tier 1 Dubai anchoring on 5 post titles for AIO citation share`
