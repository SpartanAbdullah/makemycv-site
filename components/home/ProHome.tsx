import { PRO_LAUNCH_START, PRO_LINKS, PRO_OPEN } from "@/lib/config/proState";
import {
  count,
  launchOffer,
  PRO_CTA,
  PRO_HEADLINE,
  PRO_NAME,
  PRO_NO_PROMISE,
  PRO_PACKS,
  PRO_POWERED_BY,
  PRO_SOON_LABEL,
  PRO_SUB,
  proStatus,
  tailorsIn,
} from "@/lib/pro/content";
import { ProLink } from "@/components/pro/ProLink";
import { ProOffer } from "@/components/pro/ProOffer";
import { ProSeen } from "@/components/pro/ProSeen";
import s from "@/components/pro/pro.module.css";

/**
 * MakeMyCV Pro on the home page (22 Dec 2026, owner's brief): one line under
 * the hero and a section after "Applying to a specific job?". Every word and
 * price comes from lib/pro/content.ts (scripts/check-pro.ts fails on a price
 * typed here). While packs are not on sale both say so, and neither has a
 * button that buys anything.
 */
export function ProStrip() {
  return (
    <aside className={s.strip} aria-label={PRO_NAME} data-pro-strip>
      <ProSeen surface="home_strip" />
      <div className={s.stripIn}>
        <p>
          <strong>{PRO_NAME}</strong> {PRO_OPEN ? "is here:" : "is launching soon:"} your CV reworded for each job ad. Your first one is free.
        </p>
        <ProLink href={PRO_LINKS.pro} surface="home_strip" className={s.stripLink}>
          See what Pro does
        </ProLink>
      </div>
    </aside>
  );
}

export function ProSection({ now }: { now: Date }) {
  const offer = launchOffer(PRO_LAUNCH_START, now, PRO_OPEN);
  return (
    <section className={s.home} aria-labelledby="home-pro" data-pro-home>
      <ProSeen surface="home_section" />
      <div className={`${s.wrap} ${s.homeGrid}`}>
        <div>
          <p className={s.brandLine}>
            <strong>{PRO_NAME}</strong>
            {!PRO_OPEN && <span className={s.soon}>{PRO_SOON_LABEL}</span>}
          </p>
          <h2 id="home-pro" className={`${s.h2} ${s.homeTitle}`}>
            {PRO_HEADLINE.first} <span className={s.gold}>{PRO_HEADLINE.second}</span>
          </h2>
          <p className={s.lead}>{PRO_SUB}</p>
          <ul className={s.homeList}>
            <li>The CV builder, templates, downloads and ATS checker stay free</li>
            <li>One payment for a pack of credits, no subscription</li>
            <li>You see each change and keep or skip it</li>
          </ul>
          <div className={s.ctas}>
            <ProLink href={PRO_LINKS.tailor} surface="home_section" className={s.primary}>
              {PRO_CTA.tailor}
            </ProLink>
            <ProLink href={`${PRO_LINKS.pro}#packs`} surface="home_section" className={s.ghost}>
              {PRO_CTA.packs}
            </ProLink>
          </div>
          <p className={s.status}>{proStatus(PRO_OPEN)}</p>
          <p className={s.small}>{PRO_NO_PROMISE}</p>
        </div>
        <div className={s.homeSide}>
          <ul className={s.homePacks}>
            {PRO_PACKS.map((p) => (
              <li key={p.id}>
                <span>
                  <strong>
                    {p.name}
                    {p.recommended && <em>Recommended</em>}
                  </strong>
                  {count(p.credits)} credits, up to {tailorsIn(p.credits)} tailored CVs
                </span>
                <b>AED {p.aed}</b>
              </li>
            ))}
          </ul>
          <ProOffer start={PRO_LAUNCH_START} open={PRO_OPEN} made={offer} className={s.small} />
          <p className={s.small}>
            {PRO_POWERED_BY}.
          </p>
        </div>
      </div>
    </section>
  );
}
