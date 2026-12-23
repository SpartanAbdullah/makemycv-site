/**
 * Whether MakeMyCV Pro is open, and where its links lead (22 Dec 2026).
 *
 * The app has a file with the same name and the same four exports, driven by
 * its own switch (NEXT_PUBLIC_KARAK_CREDITS). This site cannot see that
 * switch, so it has NEXT_PUBLIC_PRO_OPEN. OFF unless it is "1": off, every
 * Pro place says that packs are not on sale yet. Set it in the same release
 * that switches Karak Credits on in the app, never before, together with
 * NEXT_PUBLIC_KARAK_LAUNCH_START (the same value as the app's) if there is a
 * launch offer.
 */
export const PRO_OPEN = process.env.NEXT_PUBLIC_PRO_OPEN === "1";

/**
 * The bullet-fix session is on sale: "1" in the release that switches the
 * app's NEXT_PUBLIC_AI_FIXES on. Until then /pro says it comes later.
 */
export const PRO_FIXES_OPEN = PRO_OPEN && process.env.NEXT_PUBLIC_PRO_FIXES === "1";

/** The offer's first day, "YYYY-MM-DD" in Dubai, or undefined while it has none. */
export const PRO_LAUNCH_START = process.env.NEXT_PUBLIC_KARAK_LAUNCH_START;

export const PRO_LINKS = {
  pro: "/pro",
  tailor: "https://app.makemycv.ae/jd-match",
  buy: "https://app.makemycv.ae/credits",
  /** For a member with none left: the card that knows them, right above the packs. */
  topUp: "https://app.makemycv.ae/credits#balance",
  /** A member's own places: the dashboard, and the question whether they are one. */
  dashboard: "https://app.makemycv.ae/dashboard",
  member: "https://app.makemycv.ae/api/member",
  terms: "/terms",
  refunds: "/refunds",
} as const;
