import { APP_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { webApplicationSchema } from "@/lib/seo-schema";

/**
 * RatingsProof (2026-10-24) — the first social proof on the homepage, and the
 * only kind the hard rule allows: real, first-party, consented.
 *
 * Source: app.makemycv.ae/api/ratings/summary — one-tap stars collected after
 * an export or an ATS report, plus the quotes a human approved in the
 * database. Nothing renders until there are at least MIN ratings, because a
 * 5.0 from four people is noise dressed as proof.
 *
 * The aggregateRating node is emitted here, on the page where the number is
 * visible, which is exactly the condition lib/seo-schema.ts sets for ever
 * adding one. It merges into the site-wide WebApplication node by @id.
 *
 * "What they liked most" (2026-12-08): after a 4 or a 5 the app asks what the
 * person liked, as chips to tap. The summary carries how often each reason
 * was tapped (`liked`) and how many happy ratings carry any reason
 * (`likedFrom`). It is shown as counts of real taps, never turned into a
 * sentence someone did not write, and not before LIKED_MIN people have
 * answered. Both fields are optional: an older app release sends neither.
 */

/** The app's public summary. The variable exists so a local build can be pointed at a local app; it is not set anywhere else. */
const SUMMARY_URL = process.env.RATINGS_SUMMARY_URL || `${APP_URL}/api/ratings/summary`;

/**
 * One message a supporter left on our public Ko-fi page (the owner's choice,
 * 24 Dec 2026). The words are theirs, the first sentence as it was typed, with
 * their public name and a link to where it stands. It is about the free
 * builder and the tip was theirs to give, so it is said to be a supporter's
 * and it is never put beside MakeMyCV Pro. If the message is taken down there,
 * it comes down here.
 */
const SUPPORTER = {
  quote: "Helped me to create an ATS compliant CV.",
  name: "Mohamed Shazin",
  source: "https://ko-fi.com/makemycv_ae",
} as const;

const MIN = 25;
/** Fewer answers than this and a percentage says more than the data does. */
const LIKED_MIN = 10;
const LIKED_SHOWN = 4;

type Liked = { id: string; label: string; count: number };
type Summary = {
  count: number;
  average: number;
  quotes: { quote: string; name: string; role: string }[];
  liked?: Liked[];
  likedFrom?: number;
};

const STAR_PATH = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z";

/** Five stars filled to the average, to one decimal. The figure beside it is the text; this is its picture. */
function Stars({ average }: { average: number }) {
  const width = Math.max(0, Math.min(100, (average / 5) * 100));
  const row = (className: string) => (
    <span className={`flex gap-1 ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="22" height="22" viewBox="0 0 20 20" className="shrink-0 fill-current">
          <path d={STAR_PATH} />
        </svg>
      ))}
    </span>
  );
  return (
    <span aria-hidden="true" className="relative mx-auto block w-fit">
      {row("text-line-strong")}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${width}%` }}>
        {row("text-gold")}
      </span>
    </span>
  );
}

async function load(): Promise<Summary | null> {
  try {
    const res = await fetch(SUMMARY_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return (await res.json()) as Summary;
  } catch {
    return null;
  }
}

export async function RatingsProof() {
  const s = await load();
  if (!s || s.count < MIN) return null;
  const webapp = webApplicationSchema() as { "@id": string };
  const quotes = s.quotes.filter((q) => q.quote).slice(0, 3);
  const likedFrom = s.likedFrom ?? 0;
  const liked =
    likedFrom >= LIKED_MIN
      ? (s.liked ?? [])
          .filter((l) => l.label && l.count > 0)
          .slice(0, LIKED_SHOWN)
          .map((l) => ({ ...l, share: Math.min(100, Math.round((l.count / likedFrom) * 100)) }))
      : [];

  return (
    <section className="bg-paper py-16 md:py-20" aria-labelledby="ratings-heading">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": webapp["@id"],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: s.average,
            bestRating: 5,
            worstRating: 1,
            ratingCount: s.count,
          },
        }}
      />
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">From people who built a CV here</p>
        <div className="mt-4">
          <Stars average={s.average} />
        </div>
        <h2 id="ratings-heading" className="mt-3 font-display text-[clamp(28px,3.2vw,40px)] font-bold leading-tight tracking-tight-2 text-ink">
          Rated <span className="text-accent">{s.average.toFixed(1)} / 5</span> by {s.count.toLocaleString("en-AE")} job seekers
        </h2>
        <p className="mt-3 text-sm text-muted">
          One-tap ratings collected right after a CV export or ATS report. No cherry-picking: every rating counts.
        </p>
        {liked.length > 0 && (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-line bg-sheet p-6 text-left md:p-8">
            <h3 className="font-display text-lg font-bold tracking-tight-2 text-ink">What they liked most</h3>
            <ul className="mt-5 space-y-4">
              {liked.map((l) => (
                <li key={l.id}>
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-medium text-ink">{l.label}</span>
                    <span className="tabular-nums text-muted">{l.share}%</span>
                  </div>
                  <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper-2">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${l.share}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted">
              Tapped by {likedFrom.toLocaleString("en-AE")} people who rated MakeMyCV 4 or 5 and said why. They could pick more than one.
            </p>
          </div>
        )}
        <ul className="mt-10 flex flex-wrap justify-center gap-5 text-left">
          {quotes.map((q, i) => (
            <li key={i} className="max-w-xl flex-1 basis-[280px] rounded-2xl border border-line bg-sheet p-6">
              {/* The opening mark hangs, so the lines share one left edge. */}
              <p className="text-pretty text-base leading-relaxed text-ink [text-indent:-0.42em]">&ldquo;{q.quote}&rdquo;</p>
              {(q.name || q.role) && (
                <p className="mt-4 text-sm text-muted">
                  {q.name}
                  {q.name && q.role ? ", " : ""}
                  {q.role}
                </p>
              )}
            </li>
          ))}
          <li className="max-w-xl flex-1 basis-[280px] rounded-2xl border border-line bg-sheet p-6" data-supporter>
            <p className="text-pretty text-base leading-relaxed text-ink [text-indent:-0.42em]">&ldquo;{SUPPORTER.quote}&rdquo;</p>
            <p className="mt-4 text-sm text-muted">
              {SUPPORTER.name}, supporter.{" "}
              <a
                href={SUPPORTER.source}
                target="_blank"
                rel="noopener noreferrer"
                className="-my-3 inline-block py-3 font-semibold text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="mi-pen">Read it on Ko-fi</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
