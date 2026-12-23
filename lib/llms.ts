import { PRO_PACKS, PRO_REFUND, PRO_VALID_MONTHS } from "./pro/content";

/** The line of content/llms.txt that says packs are not on sale yet. */
const CLOSED = /^- \[MakeMyCV Pro\]\(.*$/m;

const openLines = (): string => {
  const prices = PRO_PACKS.map((p) => `AED ${p.aed}`);
  return [
    `- [MakeMyCV Pro](https://www.makemycv.ae/pro): The paid part. It rewords a CV for one job ad and writes the matching cover letter and recruiter message, from one-time packs of credits (${prices.slice(0, -1).join(", ")} or ${prices.at(-1)}) with no subscription. Credits last ${PRO_VALID_MONTHS} months. The first tailored CV is free. The CV builder, templates, downloads and ATS checker stay free.`,
    "- [MakeMyCV Pro Terms](https://www.makemycv.ae/terms): Prices, how a purchase works, and what credits can and cannot be used for.",
    `- [MakeMyCV Pro Refunds](https://www.makemycv.ae/refunds): Full refund for ${PRO_REFUND.fullDays} days if unused; unused credits refunded in proportion up to day ${PRO_REFUND.lastDay}.`,
  ].join("\n");
};

/** What /llms.txt says. Closed: the file as it is. */
export function llmsText(file: string, open: boolean): string {
  if (!open) return file;
  if (!CLOSED.test(file)) throw new Error("content/llms.txt has no MakeMyCV Pro line");
  return file.replace(CLOSED, openLines);
}
