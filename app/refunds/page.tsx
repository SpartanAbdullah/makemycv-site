import Link from "next/link";
import { notFound } from "next/navigation";
import { HelloLink, legalLink, LegalPage, LegalSection } from "@/components/legal/Legal";
import { PRO_OPEN } from "@/lib/config/proState";
import { proTermsDate } from "@/lib/config/seller";
import { count, PRO_PACKS, PRO_REFUND, PRO_RETENTION, PRO_VALID_MONTHS } from "@/lib/pro/content";
import { buildPageMetadata } from "@/lib/seo";

/**
 * The refund rules of MakeMyCV Pro (22 Dec 2026). They are the ones the app
 * works with (lib/credits/policy.ts, refundDue): every number here comes from
 * lib/pro/content.ts, which the app's tests compare with that file. The page
 * does not exist until packs are on sale.
 */
export const metadata = buildPageMetadata({
  title: "MakeMyCV Pro Refunds",
  description: `Change your mind about a MakeMyCV Pro pack: a full refund for ${PRO_REFUND.fullDays} days if unused, unused credits refunded up to day ${PRO_REFUND.lastDay}, and how to ask for it.`,
  path: "/refunds",
});

const { fullDays, lastDay } = PRO_REFUND;
const pack = PRO_PACKS[1];
/** The app's sum: what was paid x unused credits / the pack's credits, rounded down to a whole fil. */
const share = (unused: number): string => `AED ${(Math.floor((pack.aed * 100 * unused) / pack.credits) / 100).toFixed(2)}`;
const USED = 3000;

export default function RefundsPage() {
  if (!PRO_OPEN) notFound();
  const rows = [
    [`Up to day ${fullDays}, no credit used`, "The full price you paid"],
    [`Up to day ${fullDays}, some credits used`, "The unused credits, in proportion to what you paid"],
    [`Day ${fullDays + 1} to day ${lastDay}`, "The unused credits, in proportion to what you paid"],
    [`After day ${lastDay}`, `No refund. Your credits stay yours to use until they expire, ${PRO_VALID_MONTHS} months after you bought them`],
  ];
  return (
    <LegalPage
      first="Refund"
      second="Rules"
      updated={proTermsDate()}
      short={[
        `Full price back in the first ${fullDays} days if you have not used any of the pack's credits.`,
        `Up to day ${lastDay}, you get back the share you have not used.`,
        `After day ${lastDay} there is no refund, and your credits still work until they expire.`,
        "If what you bought does not work or is not as described, these limits do not apply. Write to us.",
      ]}
    >
      <LegalSection title="If you change your mind">
        <p>These are the rules for a MakeMyCV Pro pack. The days are counted from your payment.</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm" data-refund-table>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-2 pr-4 font-semibold text-ink">When you ask</th>
                <th scope="col" className="py-2 font-semibold text-ink">What you get back</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([when, what]) => (
                <tr key={when} className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink">{when}</th>
                  <td className="py-3">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          An example: you paid AED {pack.aed} for the {pack.name} pack and used {count(USED)} of its {count(pack.credits)} credits. The other{" "}
          {count(pack.credits - USED)} are worth {share(pack.credits - USED)}, and that is your refund. If you bought at an offer price, the sum starts from
          the price you paid. We do not take off any fee.
        </p>
        <p>
          Why day {lastDay}: our payment provider cannot send a refund later than that. The refund has to be sent by then, not only asked for, so please
          write a few days earlier.
        </p>
      </LegalSection>

      <LegalSection title="How to ask">
        <p>
          Email <HelloLink /> from the address you sign in with and say which pack it is about. You do not need to give a reason. We take back the unused
          credits and send the money by hand, to the card or account you paid with. For a change of mind we cannot send it anywhere else or pay it in
          cash. Your bank decides when it shows on your statement, which can take several working days.
        </p>
      </LegalSection>

      <LegalSection title="If something does not work">
        <p>
          When a tailored CV, letter or message you paid for fails to generate, its credits go back to your balance by themselves. If you paid and no credits
          arrived, open or reload your credits page: it checks your payment by itself. If they are still missing, email us.
        </p>
        <p>
          The rules above are for a change of mind. They do not limit the rights you have under UAE law. If what you bought does not work or is not as
          described, write to us at any time, also after day {lastDay}, and we will put it right, or refund you in full or in part. After that day the payment provider can no
          longer send the money back, so we would agree another way with you, such as a bank transfer.
        </p>
      </LegalSection>

      <LegalSection title="If you delete your account">
        <p>
          Unused credits you bought in the last {lastDay} days are refunded in proportion to what you paid. Older ones are deleted with the account. The
          page tells you which are which before you confirm. We keep a record of the payment for {PRO_RETENTION.paymentYears} years, without your email
          address or anything else from your account. The <Link href="/privacy#pro" className={legalLink}>privacy policy</Link> says what is in it.
        </p>
      </LegalSection>

      <LegalSection title="If you dispute a payment with your bank">
        <p>
          Please write to us first: it is quicker. While a payment is under dispute its unused credits are taken out of your account, and we cannot send a
          refund for it at the same time. If the dispute closes and the payment stays with us, email us and we put the credits back.
        </p>
        <p>
          The <Link href="/terms" className={legalLink}>terms</Link> cover everything else about credits and packs.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
