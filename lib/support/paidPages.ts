/**
 * The pages of this site that sell something or hold its terms: the footer
 * leaves the tip out there. Whole addresses that exist, never a prefix: a
 * missing address gets the one prebuilt 404 page, and a footer that changes
 * there once the browser knows the address is a hydration error.
 */
const PAID_PAGES: readonly string[] = ["/pro", "/terms", "/refunds", "/human-cv-review"];
export const isPaidPage = (pathname: string | null | undefined): boolean => PAID_PAGES.includes(pathname ?? "");
