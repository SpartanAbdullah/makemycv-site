"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { builderCarryUrl, isLetterScenario, noticeCarryWord, writeNoticeCarry } from "@/lib/carry";
import { freeToolCtaAttrs } from "@/lib/inline-cta";
import {
  computeNotice,
  lastWorkingDay,
  type NoticeScenario,
} from "@/components/tools/notice";
import { formatAed, formatAedPrecise } from "@/components/tools/gratuity";
import { CopyBreakdownButton, WhatsAppShareButton } from "@/components/tools/CopyBreakdownButton";

const scenarios: Array<{ value: NoticeScenario; label: string }> = [
  { value: "standard", label: "After probation (normal case)" },
  { value: "probation-employer", label: "Probation — employer is terminating" },
  {
    value: "probation-resign-uae",
    label: "Probation — I'm resigning to join another UAE employer",
  },
  {
    value: "probation-resign-leave",
    label: "Probation — I'm resigning and leaving the UAE",
  },
];

/**
 * Interactive UAE notice-period calculator (client island), v2 — upgraded
 * from the calculator-pain research:
 *  • explicit direction-of-money ("you owe" vs "employer owes you") driven
 *    by a who-is-ending toggle;
 *  • optional notice-start date → the actual calendar LAST WORKING DAY
 *    (the thing people plan visas and start dates around);
 *  • plain-language notes on each probation branch (gratuity = 0, the
 *    leaving-UAE and join-another-employer wrinkles);
 *  • full-wage basis called out explicitly; copy-breakdown button.
 * Citable text stays server-rendered on the page; logic in pure `notice.ts`.
 */
export function NoticePeriodCalculator() {
  const [scenario, setScenario] = useState<NoticeScenario>("standard");
  const [whoEnds, setWhoEnds] = useState<"me" | "employer">("me");
  const [contractDays, setContractDays] = useState("30");
  const [salary, setSalary] = useState("");
  const [served, setServed] = useState("");
  const [startDate, setStartDate] = useState("");

  const grossSalary = parseFloat(salary);
  const cd = parseInt(contractDays, 10);
  const sd = parseInt(served, 10);

  const result = computeNotice({
    scenario,
    contractDays: Number.isNaN(cd) ? 30 : cd,
    grossSalary: Number.isNaN(grossSalary) ? 0 : grossSalary,
    servedDays: Number.isNaN(sd) ? 0 : sd,
  });

  const hasSalary = salary !== "" && grossSalary > 0;
  const lastDay = startDate ? lastWorkingDay(startDate, result.requiredDays) : null;

  // Who owes whom for the unserved part.
  const iAmLeaving =
    scenario === "probation-resign-uae" ||
    scenario === "probation-resign-leave" ||
    (scenario === "standard" && whoEnds === "me");

  function buildBreakdown(): string {
    const lines = [
      "UAE Notice Period Estimate — makemycv.ae/notice-period-calculator",
      `Situation: ${scenarios.find((s) => s.value === scenario)?.label}${scenario === "standard" ? ` (${whoEnds === "me" ? "I am resigning" : "employer is terminating"})` : ""}`,
      `Required notice (Art. ${scenario === "standard" ? "43" : "9"}): ${result.requiredDays} days`,
    ];
    if (lastDay) lines.push(`Notice starting ${startDate} → last working day: ${lastDay}`);
    if (hasSalary) {
      lines.push(
        `Daily wage (FULL salary ÷ 30 — not basic): ${formatAedPrecise(result.dailyWage)}`,
        `Unserved days: ${result.unservedDays}`,
        `Payment in lieu: ${formatAed(result.payInLieu)} — ${
          result.unservedDays === 0
            ? "none (full notice served)"
            : iAmLeaving
              ? "owed BY you to the employer (deductible from your settlement)"
              : "owed TO you by the employer"
        }`,
      );
    }
    lines.push("Estimate only — confirm with MOHRE (600 590 000) or your employer.");
    return lines.join("\n");
  }

  const inputCls =
    "mt-2 w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <div className="rounded-[28px] bg-sheet p-6 shadow-float md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="text-sm font-semibold text-ink-2">
            Your situation
          </span>
          <select
            value={scenario}
            onChange={(e) => setScenario(e.target.value as NoticeScenario)}
            className={inputCls}
          >
            {scenarios.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        {scenario === "standard" && (
          <>
            <label className="block">
              <span className="text-sm font-semibold text-ink-2">
                Who is ending the contract?
              </span>
              <select
                value={whoEnds}
                onChange={(e) => setWhoEnds(e.target.value as "me" | "employer")}
                className={inputCls}
              >
                <option value="me">I&rsquo;m resigning</option>
                <option value="employer">My employer is terminating</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-ink-2">
                Notice period in your contract (days)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={30}
                max={90}
                placeholder="e.g. 30"
                value={contractDays}
                onChange={(e) => setContractDays(e.target.value)}
                className={inputCls}
              />
              <span className="mt-1 block text-xs text-muted">
                The law allows 30–90 days; values outside that range are clamped.
              </span>
            </label>
          </>
        )}

        <label className="block">
          <span className="text-sm font-semibold text-ink-2">
            Full monthly salary (AED)
          </span>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            placeholder="e.g. 12000"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className={inputCls}
          />
          <span className="mt-1 block text-xs text-muted">
            Total salary <strong>including allowances</strong> — notice pay in
            lieu uses the full wage (Art. 43), unlike gratuity which uses basic.
          </span>
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-ink-2">
            Notice days you&rsquo;ll actually serve
          </span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="e.g. 0"
            value={served}
            onChange={(e) => setServed(e.target.value)}
            className={inputCls}
          />
          <span className="mt-1 block text-xs text-muted">
            Leave 0 if no notice will be worked at all.
          </span>
        </label>

        <label className="block md:col-span-2">
          <span className="text-sm font-semibold text-ink-2">
            Notice starts on <span className="font-normal text-muted">(optional — shows your last working day)</span>
          </span>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={inputCls}
          />
        </label>
      </div>

      {/* Result */}
      <div className="mt-6 rounded-2xl bg-paper-2 p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          Required notice
        </p>
        <p className="mt-2 font-display text-4xl font-extrabold text-accent">
          {result.requiredDays} days
        </p>
        {lastDay && (
          <p className="mt-2 text-base text-ink-2">
            Serving in full, your last working day would be{" "}
            <strong>{lastDay}</strong>.
          </p>
        )}
        {result.clamped && (
          <p className="mt-2 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Your contract figure sits outside the statutory 30&ndash;90 day
            range, so the law clamps it to {result.requiredDays} days.
          </p>
        )}

        {hasSalary && (
          <>
            <dl className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              <div className="flex justify-between border-b border-line py-1.5">
                <dt className="text-muted">Daily wage (full salary ÷ 30)</dt>
                <dd className="font-semibold text-ink">
                  {formatAedPrecise(result.dailyWage)}
                </dd>
              </div>
              <div className="flex justify-between border-b border-line py-1.5">
                <dt className="text-muted">Unserved notice days</dt>
                <dd className="font-semibold text-ink">
                  {result.unservedDays} days
                </dd>
              </div>
            </dl>

            {result.unservedDays === 0 ? (
              <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-900">
                Full notice served — <strong>no payment in lieu either way</strong>.
              </p>
            ) : iAmLeaving ? (
              <p className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800">
                <strong>You would owe your employer {formatAed(result.payInLieu)}</strong>{" "}
                for the {result.unservedDays} unserved days — and it can
                legally be deducted from your final settlement or gratuity. If
                serving longer costs less than that, it usually pays to serve.
              </p>
            ) : (
              <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-900">
                <strong>Your employer would owe you {formatAed(result.payInLieu)}</strong>{" "}
                for the {result.unservedDays} days of notice they&rsquo;re not
                letting you work — on your full wage, on top of your other
                settlement dues.
              </p>
            )}
          </>
        )}

        {/* Probation-specific realities */}
        {scenario !== "standard" && (
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            <p>
              <strong>Gratuity during probation: AED 0.</strong> End-of-service
              gratuity needs one full year of service, so leaving in probation
              means no gratuity — but accrued leave (from month 6) and unpaid
              salary are still owed.
            </p>
            {scenario === "probation-resign-uae" && (
              <p>
                Joining another UAE employer straight from probation? By law
                your <strong>new employer may owe your old one</strong>{" "}
                compensation for recruitment costs (Art. 9) — worth knowing if
                the new company hesitates; it&rsquo;s their bill, not yours.
              </p>
            )}
            {scenario === "probation-resign-leave" && (
              <p>
                Leaving the UAE: serve the 14 days, and note that if you return
                and join a UAE employer <strong>within 3 months</strong>, the
                new employer may owe your previous one recruitment-cost
                compensation (Art. 9).
              </p>
            )}
          </div>
        )}
      </div>

      {/* Take this result with you (6B, lib/carry.ts). The letter gets the
          situation, the contract's notice days and the start date, through
          this site's sessionStorage on the press of the link. The builder
          gets one word for the notice period, and only when its UAE
          Essentials step has an option for it. Neither link is drawn for an
          employer ending the contract: that is not a resignation, and the
          notice is not the person's availability. */}
      {iAmLeaving && isLetterScenario(scenario) && (
        <div className="mt-4 flex flex-col gap-2 text-sm" data-carry-links>
          <Link
            href="/resignation-letter-generator"
            onClick={() =>
              writeNoticeCarry({
                scenario,
                contractDays: /^\d{1,3}$/.test(contractDays) ? contractDays : "30",
                startDate,
              })
            }
            className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
          >
            Write my resignation letter with this notice period
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          {noticeCarryWord(result.requiredDays) && (
            <a
              href={builderCarryUrl(noticeCarryWord(result.requiredDays)!, "uaeEssentials")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
              {...freeToolCtaAttrs("notice", "build", { id: "notice_carry_availability", location: "calculator_result" })}
            >
              Put this notice period on my CV
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {/* Copy */}
      <div className="mt-4 flex flex-wrap gap-3">
        <CopyBreakdownButton getText={buildBreakdown} label="Copy my notice breakdown" />
        <WhatsAppShareButton getText={buildBreakdown} tool="notice" />
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Estimate only, for the standard private-sector case under Federal
        Decree-Law No. 33 of 2021 (Articles 9 &amp; 43). Dismissal for gross
        misconduct under Article 44 and some free-zone contracts differ.
        Confirm your exact position with{" "}
        <a
          href="https://www.mohre.gov.ae/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent hover:underline"
        >
          MOHRE
        </a>{" "}
        or your employer.
      </p>
    </div>
  );
}
