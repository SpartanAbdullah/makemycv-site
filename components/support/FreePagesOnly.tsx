"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { isPaidPage } from "@/lib/support/paidPages";

/**
 * Leaves the footer's way to a tip out of the pages that sell something or
 * hold its terms: tips and MakeMyCV Pro are kept apart (owner, 24 Dec 2026).
 */
export function FreePagesOnly({ children, otherwise = null }: { children: ReactNode; otherwise?: ReactNode }) {
  return isPaidPage(usePathname()) ? otherwise : children;
}
