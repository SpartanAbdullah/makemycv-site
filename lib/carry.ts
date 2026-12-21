/**
 * Taking what was entered on one page to the next (6B, 2026-12-20).
 *
 * The builder's half, with the full reasoning, is `lib/carry.ts` in
 * makemycv-app. The two files agree on four things: the `carry` word list,
 * the two message types, the version, and the builder's origin. Change them
 * together.
 *
 * THREE WAYS, by what is carried:
 *
 * 1. www to www (notice calculator → resignation letter): the notice
 *    situation, the contract's notice days and the start date go into
 *    sessionStorage on this site (`mmcv_carry_notice`), written by the press
 *    of the link and removed by the letter page as it reads it. Same tab,
 *    same origin, never in the address.
 *
 * 2. www to the builder, nothing personal: one word in the address,
 *    `?carry=<word>`, from a closed list (a notice period of 14, 30, 60 or 90
 *    days; one of the ten example job titles; the city Dubai). The builder
 *    ignores any other word and removes it from the address at once.
 *
 * 3. www to the builder, personal (the name, job title and company typed
 *    into the resignation letter): never in an address, a cookie or a
 *    request. One button opens the builder in a new tab; the builder asks
 *    this tab; this tab answers with `postMessage` addressed to the
 *    builder's origin only, once, and only to the tab it opened.
 *
 * No analytics event carries any of these values.
 */
import { APP_URL } from "@/lib/seo";

/** Where a carried message may be sent. */
export const BUILDER_ORIGIN = new URL(APP_URL).origin;

export const CARRY_READY = "mmcv:carry-ready";
export const CARRY_MESSAGE = "mmcv:carry";
export const CARRY_VERSION = 1;

/** The notice periods the builder's UAE Essentials step offers. */
const NOTICE_WORDS: Record<number, string> = { 14: "notice_14", 30: "notice_30", 60: "notice_60", 90: "notice_90" };

/** `notice_30` for 30 days; null for a period the builder has no option for (45 days, say). */
export function noticeCarryWord(days: number): string | null {
  return NOTICE_WORDS[days] ?? null;
}

/** The builder, opened on a step, with one word from the closed list. */
export function builderCarryUrl(word: string, step?: "uaeEssentials"): string {
  const url = new URL("/builder", APP_URL);
  if (step) url.searchParams.set("step", step);
  url.searchParams.set("carry", word);
  return url.toString();
}

/* ── 1. notice calculator → resignation letter ─────────────────────────── */

export const NOTICE_CARRY_KEY = "mmcv_carry_notice";

const LETTER_SCENARIOS = ["standard", "probation-resign-uae", "probation-resign-leave"] as const;
export type CarriedScenario = (typeof LETTER_SCENARIOS)[number];

export type NoticeCarry = {
  scenario: CarriedScenario;
  /** The contract's notice days, as typed: digits only. */
  contractDays: string;
  /** yyyy-mm-dd, or "" when no date was entered. */
  startDate: string;
};

/** Is this a situation the letter covers? (An employer ending the contract is not a resignation.) */
export function isLetterScenario(scenario: string): scenario is CarriedScenario {
  return (LETTER_SCENARIOS as readonly string[]).includes(scenario);
}

/** What was stored, checked field by field; null for anything else. */
export function parseNoticeCarry(raw: string | null): NoticeCarry | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;
  if (d.v !== CARRY_VERSION) return null;
  if (typeof d.scenario !== "string" || !isLetterScenario(d.scenario)) return null;
  if (typeof d.contractDays !== "string" || !/^\d{1,3}$/.test(d.contractDays)) return null;
  if (typeof d.startDate !== "string" || !/^(\d{4}-\d{2}-\d{2})?$/.test(d.startDate)) return null;
  return { scenario: d.scenario, contractDays: d.contractDays, startDate: d.startDate };
}

export function writeNoticeCarry(carry: NoticeCarry): void {
  try {
    window.sessionStorage.setItem(NOTICE_CARRY_KEY, JSON.stringify({ v: CARRY_VERSION, ...carry }));
  } catch {
    // Storage refused: the letter page opens with its own defaults.
  }
}

/** Read once and removed: a reload or a later visit starts from the defaults. */
export function takeNoticeCarry(): NoticeCarry | null {
  try {
    const raw = window.sessionStorage.getItem(NOTICE_CARRY_KEY);
    if (raw === null) return null;
    window.sessionStorage.removeItem(NOTICE_CARRY_KEY);
    return parseNoticeCarry(raw);
  } catch {
    return null;
  }
}

/* ── 3. resignation letter → builder ───────────────────────────────────── */

export type LetterDetails = { fullName: string; jobTitle: string; company: string };

/**
 * Opens the builder in a new tab and hands it the three details when it
 * asks. Returns false when the browser refused to open the tab (nothing is
 * carried and the caller says so).
 *
 * The new tab is opened WITHOUT `noopener`: the builder has to be able to
 * ask this tab. The answer is addressed to the builder's origin, so no other
 * page can read it, and it is given only to the tab this call opened, only
 * once, and not after two minutes.
 */
export function openBuilderWithDetails(details: LetterDetails): boolean {
  const tab = window.open(builderCarryUrl("letter"), "_blank");
  if (!tab) return false;
  const stop = () => window.removeEventListener("message", onMessage);
  function onMessage(event: MessageEvent) {
    if (event.origin !== BUILDER_ORIGIN || event.source !== tab) return;
    const data = event.data as { type?: unknown } | null;
    if (!data || data.type !== CARRY_READY) return;
    stop();
    tab?.postMessage({ type: CARRY_MESSAGE, v: CARRY_VERSION, details }, BUILDER_ORIGIN);
  }
  window.addEventListener("message", onMessage);
  window.setTimeout(stop, 120000);
  return true;
}
