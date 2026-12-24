/**
 * Who sells MakeMyCV Pro, as printed on /terms (22 Dec 2026).
 *
 * UAE online-sales rules ask a seller to show who they are: the licensed
 * name, the licence, an address and a phone number. These are the owner's
 * facts. They are typed by the owner in the hosting environment
 * (docs/pro-switch-on-runbook.md in the app repo) and are never guessed: an
 * empty one is simply not printed, and `npm run test:pro` lists it when Pro is open.
 */
export const SELLER_FACTS = [
  { label: "Seller", variable: "NEXT_PUBLIC_SELLER_NAME", value: process.env.NEXT_PUBLIC_SELLER_NAME ?? "" },
  { label: "Trade licence", variable: "NEXT_PUBLIC_SELLER_LICENCE", value: process.env.NEXT_PUBLIC_SELLER_LICENCE ?? "" },
  { label: "Address", variable: "NEXT_PUBLIC_SELLER_ADDRESS", value: process.env.NEXT_PUBLIC_SELLER_ADDRESS ?? "" },
  { label: "Phone", variable: "NEXT_PUBLIC_SELLER_PHONE", value: process.env.NEXT_PUBLIC_SELLER_PHONE ?? "" },
] as const;

export const sellerFacts = () => SELLER_FACTS.filter((f) => f.value.trim() !== "");

/**
 * The date printed on /terms, /refunds and, once Pro is open, /privacy: the
 * launch day when there is one, else the day the wording was finished.
 * Change WRITTEN when the wording changes.
 */
const WRITTEN = "2026-12-24";
export function proTermsDate(start: string | undefined = process.env.NEXT_PUBLIC_KARAK_LAUNCH_START): string {
  const day = start && /^\d{4}-\d{2}-\d{2}$/.test(start) && !Number.isNaN(Date.parse(start)) && start > WRITTEN ? start : WRITTEN;
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
