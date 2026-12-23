import { PRO_LAUNCH_START, PRO_LINKS, PRO_OPEN } from "@/lib/config/proState";
import {
  anchorLead,
  count,
  launchOffer,
  perTailor,
  priceAnchor,
  PRO_CTA,
  PRO_HEADLINE,
  PRO_LINE,
  PRO_NAME,
  PRO_NO_PROMISE,
  PRO_PACKS,
  PRO_POWERED_BY,
  PRO_SOON_LABEL,
  PRO_SUB,
  proStatus,
  tailorsIn,
} from "@/lib/pro/content";
import { PRO_HERO_LOOM } from "@/lib/pro/threads";
import { ProBenefits } from "@/components/pro/ProBenefits";
import { ProLink } from "@/components/pro/ProLink";
import { ProLoom } from "@/components/pro/ProLoom";
import { ProMark } from "@/components/pro/ProMark";
import { ProOffer } from "@/components/pro/ProOffer";
import { ProThreadLine } from "@/components/pro/ProThreadLine";
import { ProSeen } from "@/components/pro/ProSeen";
import s from "@/components/pro/pro.module.css";

/**
 * MakeMyCV Pro on the home page (22 Dec 2026; the gold thread 23 Dec 2026,
 * owner's brief): a card in the hero, under the free button and never before
 * it, and a section after "Applying to a specific job?". Every word and price
 * comes from lib/pro/ (scripts/check-pro.ts fails on a price typed here).
 * While packs are not on sale both say so, and neither has a button that buys
 * anything.
 */
const ROWS = [
  ...PRO_HERO_LOOM.lines.map((l) => ({ key: l.ask, asks: [l.ask], before: l.before, after: l.after, weight: 3 })),
  { key: PRO_HERO_LOOM.missing.ask, asks: [PRO_HERO_LOOM.missing.ask], missing: PRO_HERO_LOOM.missing.line, weight: 2 },
];

export function ProHeroCard() {
  return (
    <aside className={s.heroCard} aria-label={PRO_NAME} data-pro-hero-card>
      <ProSeen surface="home_hero" />
      <p className={s.brandLine}>
        <ProMark />
        <strong>{PRO_NAME}</strong>
        {!PRO_OPEN && <span className={s.soon}>{PRO_SOON_LABEL}</span>}
      </p>
      <p className={s.heroCardLine}>
        {PRO_LINE.first} <span>{PRO_LINE.second}</span>
      </p>
      <ProLoom asks={PRO_HERO_LOOM.asks} rows={ROWS} asksLabel={`${PRO_HERO_LOOM.label}: ${PRO_HERO_LOOM.adTitle} asks for`} heads={["The ad asks for", "A CV, before and after"]} play="view" compact />
      <div className={s.heroCardMini}>
        <ProThreadLine id="office" />
      </div>
      <div className={s.heroCardFoot}>
        <p className={s.anchor} data-pro-anchor>
          <span>{anchorLead(PRO_OPEN)}</span>
          {priceAnchor().map((fact) => (
            <b key={fact}>{fact}</b>
          ))}
        </p>
        <ProLink href={PRO_LINKS.pro} surface="home_hero" className={s.heroCardLink}>
          {PRO_CTA.how}
        </ProLink>
      </div>
      <p className={s.heroCardNote}>
        <span className={s.heroCardMade}>{PRO_HERO_LOOM.label}. </span>
        Your first tailored CV is free, and so is the builder.
      </p>
    </aside>
  );
}

export function ProSection({ now }: { now: Date }) {
  const offer = launchOffer(PRO_LAUNCH_START, now, PRO_OPEN);
  return (
    <section className={s.home} aria-labelledby="home-pro" data-pro-home>
      <ProSeen surface="home_section" />
      <div className={s.wrap}>
        <p className={s.brandLine}>
          <ProMark />
          <strong>{PRO_NAME}</strong>
          {!PRO_OPEN && <span className={s.soon}>{PRO_SOON_LABEL}</span>}
        </p>
        <h2 id="home-pro" className={`${s.h2} ${s.homeTitle}`}>
          {PRO_HEADLINE.first} <span className={s.gold}>{PRO_HEADLINE.second}</span>
        </h2>
        <p className={s.lead}>{PRO_SUB}</p>
        <ProBenefits className={s.homeBenefits} />
        <div className={s.homeOffer}>
          <div>
            <p className={s.status}>{proStatus(PRO_OPEN)} The CV builder, templates, downloads and ATS checker stay free.</p>
            <div className={s.ctas}>
              <ProLink href={PRO_LINKS.tailor} surface="home_section" className={s.primary}>
                {PRO_CTA.tailor}
              </ProLink>
              <ProLink href={`${PRO_LINKS.pro}#packs`} surface="home_section" className={s.ghost}>
                {PRO_CTA.packs}
              </ProLink>
            </div>
            <p className={s.small}>{PRO_NO_PROMISE}</p>
          </div>
          <div>
            <ul className={s.homePacks}>
              {PRO_PACKS.map((p) => (
                <li key={p.id} className={p.recommended ? s.homePackHero : undefined}>
                  <span>
                    <strong>
                      {p.name}
                      {p.recommended && <em>Recommended</em>}
                    </strong>
                    Up to {tailorsIn(p.credits)} fitted CVs, {count(p.credits)} credits
                  </span>
                  <b>
                    <strong>AED {p.aed}</strong>
                    {perTailor(p)} for each
                  </b>
                </li>
              ))}
            </ul>
            <ProOffer start={PRO_LAUNCH_START} open={PRO_OPEN} made={offer} className={s.small} />
            <p className={s.small}>One payment, no subscription. {PRO_POWERED_BY}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
