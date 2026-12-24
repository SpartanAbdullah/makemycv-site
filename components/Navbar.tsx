"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProPill } from "@/components/pro/ProPill";
import { useProMember } from "@/components/pro/useProMember";
import { PRO_OPEN } from "@/lib/config/proState";

/* /support deliberately lives in the FOOTER only (2026-08-11). The tip ask
   doesn't belong in the primary nav — it competes with the tool links for the
   one row of attention that actually drives usage. It stays linked sitewide
   from the footer, so it keeps its internal links and remains crawlable. */
/* `ctaId` marks the nav links that open a product surface; the delegated
   [data-event] dispatcher in app/layout.tsx turns the data-* attributes into a
   `cta_click` push (GA4 audit §8, 2026-10-31). Plain pages stay untracked. */
const links: { href: string; label: string; ctaId?: string; pro?: true }[] = [
  { href: "/", label: "Home" },
  { href: "/templates", label: "Templates" },
  { href: "/jd-match", label: "JD Match", ctaId: "navbar_jd_match" },
  /* MakeMyCV Pro: a gold pill since 23 Dec 2026, on a phone in the bar itself.
     Counted as `pro_cta_click`, not `cta_click`. */
  { href: "/pro", label: "Pro", pro: true },
  /* The calculators bring a third of search impressions but had no header
     link (2026-11-21). Points at the tools grid on the home page; Contact
     stays in the footer. */
  { href: "/#free-tools", label: "Free Tools", ctaId: "navbar_free_tools" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

/* Mobile menu ids carry a `_mobile` suffix, matching navbar_build_cv_mobile. */
const ctaAttrs = (ctaId: string | undefined, suffix = "") =>
  ctaId
    ? { "data-event": "cta_click", "data-cta-id": `${ctaId}${suffix}`, "data-cta-location": "navbar" }
    : undefined;

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  /* The crown of somebody who has bought a pack (23 Dec 2026). The app's server
     answers for its own session cookie, which this site cannot read; nobody is
     asked about while Pro is closed. One question for all three pills. */
  const member = useProMember(PRO_OPEN ? "www" : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-xl transition-shadow duration-150 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      {/* Container mirrors the hero: 1400px, same responsive gutters — the
          nav must not read narrower than the sections under it. */}
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 py-3.5 md:px-10 xl:px-14">
        {/* Logo — the shared brand mark (source: makemycv-app/public/logos)
            with the wordmark set live in Outfit. The old logo-horizontal.svg
            carried a Poppins-outlined wordmark that clashed with the 2026-08
            Outfit reskin; live text stays pixel-sharp and on-face, and the
            mark tile gets the same 3D-glass depth as the CTAs. */}
        <Link
          href="/"
          className="flex items-center gap-2.5 max-[359px]:gap-1.5"
          aria-label="MakeMyCV — home"
        >
          <span className="logo-mark-3d shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/logo-mark.svg"
              alt=""
              width={64}
              height={64}
              className="h-9 w-9 md:h-10 md:w-10"
            />
          </span>
          <span className="font-display text-[19px] font-semibold leading-none tracking-tight-2 md:text-[21px]">
            <span className="text-[#1B2A4A]">makemycv</span>
            <span className="text-gold-deep">.ae</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-3.5 lg:flex xl:gap-5 min-[1400px]:gap-7">
          {links.map((link) => {
            const isActive = pathname === link.href;
            /* From 1280px the place keeps the visitor pill's width: a member's is
               narrower, and the links beside it would move when the answer arrives. */
            if (link.pro)
              return (
                <span key={link.href} className="inline-flex justify-center xl:min-w-[202px]">
                  <ProPill surface="nav" line="wide" current={isActive} member={member} />
                </span>
              );
            return (
              <Link
                key={link.href}
                href={link.href}
                {...ctaAttrs(link.ctaId)}
                className={`${/* The logo beside it goes home too: the room goes to the rest. */ link.href === "/" ? "hidden min-[1400px]:inline" : ""} relative whitespace-nowrap text-sm font-semibold transition-colors duration-150 after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:bg-accent after:transition-all after:duration-150 ${
                  isActive
                    ? "text-accent after:w-full"
                    : "text-ink-2 hover:text-accent after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex xl:gap-3">
          <Link
            href="/resume-checker"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-sheet px-4 py-2.5 text-sm font-semibold text-ink shadow-float transition-all duration-200 hover:-translate-y-px xl:px-5 hover:text-accent hover:shadow-float-hover"
            data-event="cta_click"
            data-cta-id="navbar_ats_checker"
            data-cta-location="navbar"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
            />
            ATS Checker
          </Link>
          <a
            href="https://app.makemycv.ae"
            className="btn-primary whitespace-nowrap px-4 py-2.5 text-sm font-semibold text-white xl:px-5"
            data-event="cta_click"
            data-cta-id="navbar_build_cv"
            data-cta-location="navbar"
          >
            Build my UAE CV — free
          </a>
        </div>

        {/* Phone: the pill, then the hamburger */}
        <div className="flex items-center gap-4 max-[359px]:gap-2 lg:hidden">
        <ProPill surface="nav" current={pathname === "/pro"} member={member} crownAlone="narrow" />
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-8 flex-col items-center justify-center gap-1.5"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`h-0.5 w-6 bg-ink-2 transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-ink-2 transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-ink-2 transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-paper/95 px-6 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {links.map((link) => {
              const isActive = pathname === link.href;
              if (link.pro)
                return (
                  <div key={link.href}>
                    <ProPill surface="nav_mobile" line="always" current={isActive} member={member} onClick={() => setMenuOpen(false)} />
                  </div>
                );
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  {...ctaAttrs(link.ctaId, "_mobile")}
                  className={`text-sm font-medium transition-colors duration-150 ${
                    isActive ? "text-accent" : "text-ink-2 hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/resume-checker"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-sheet px-5 py-2.5 text-center text-sm font-semibold text-ink shadow-float transition-all duration-200 hover:text-accent hover:shadow-float-hover"
              data-event="cta_click"
              data-cta-id="navbar_ats_checker_mobile"
              data-cta-location="navbar"
            >
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              />
              ATS Checker
            </Link>
            <a
              href="https://app.makemycv.ae"
              className="btn-primary px-5 py-2.5 text-center text-sm font-semibold text-white"
              data-event="cta_click"
              data-cta-id="navbar_build_cv_mobile"
              data-cta-location="navbar"
            >
              Build my UAE CV — free
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
