/**
 * StudyBarChart: horizontal bars for the job-ad study, one series (share of
 * ads), so no legend; the heading names it. Server component: bars, values and
 * ranges are in the initial HTML.
 *
 * Marks follow the dataviz skill: bars capped at 20px, 4px rounded data end,
 * square at the baseline, value at the tip in a text ink (never the bar colour),
 * the 95% range as a thin 2px whisker. Hover or keyboard focus on a row shows
 * the count and range; the same numbers are in the table view below the chart.
 * Bar colour --color-accent (#0e7c4a) passes the palette validator against
 * --color-paper (#fbfaf7).
 */
export type StudyBar = {
  key: string;
  label: string;
  k: number;
  n: number;
  pct: number;
  lo: number;
  hi: number;
};

export function formatShare(pct: number, k: number): string {
  return pct < 1 && k > 0 ? "<1%" : `${Math.round(pct)}%`;
}

export function StudyBarChart({ bars, caption }: { bars: StudyBar[]; caption: string }) {
  return (
    <figure>
      <ul className="space-y-2" aria-label={caption}>
        {bars.map((b) => {
          const detail = `${b.k} of ${b.n} ads (95% range ${Math.round(b.lo)}–${Math.round(b.hi)}%)`;
          const width = Math.max(b.pct, 0.6);
          return (
            <li
              key={b.key}
              tabIndex={0}
              aria-label={`${b.label}: ${formatShare(b.pct, b.k)}, ${detail}`}
              className="group relative grid grid-cols-1 gap-1 rounded-lg px-2 py-1.5 outline-none transition-colors hover:bg-paper-2 focus-visible:bg-paper-2 focus-visible:ring-2 focus-visible:ring-accent/40 sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-center sm:gap-4"
            >
              <span className="text-sm leading-snug text-ink-2">{b.label}</span>
              {/* Plot area: 0-100% of the box, with 3rem kept free on the right for the value. */}
              <span aria-hidden="true" className="relative mr-12 block h-6">
                <span className="absolute inset-x-0 top-1/2 h-[6px] -translate-y-1/2 rounded-sm bg-line/60" />
                <span
                  className="absolute left-0 top-1/2 h-5 -translate-y-1/2 rounded-r bg-accent"
                  style={{ width: `${width}%` }}
                />
                <span
                  className="absolute top-1/2 h-[2px] -translate-y-1/2 bg-ink/50"
                  style={{ left: `${b.lo}%`, width: `${Math.max(b.hi - b.lo, 0.4)}%` }}
                />
                <span
                  className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-2 text-sm font-semibold tabular-nums text-ink"
                  style={{ left: `${Math.max(width, b.hi)}%` }}
                >
                  {formatShare(b.pct, b.k)}
                </span>
              </span>
              <span
                role="tooltip"
                className="pointer-events-none absolute right-2 top-0 z-10 hidden -translate-y-full rounded-md bg-ink px-2.5 py-1.5 text-xs text-white shadow-float group-hover:block group-focus-visible:block"
              >
                {detail}
              </span>
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-4 text-xs leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}
