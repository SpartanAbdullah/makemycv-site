"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyText } from "@/components/tools/copyText";

/**
 * Copy one example line (6A, 2026-12-20), for the strong bullets on the CV
 * example pages.
 *
 * Those bullets are illustrations: their figures were written to show the
 * pattern and belong to nobody. So the button never just says "Copied": it
 * says to put your own figures in, every time. The sentence is part of the
 * feature, not decoration; do not shorten it to a tick.
 *
 * Nothing is sent anywhere: no event carries the text or says which line.
 */
export function CopyLineButton({ text, label = "Copy this line" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function onClick() {
    const ok = await copyText(text);
    setState(ok ? "copied" : "failed");
    if (ok) setTimeout(() => setState("idle"), 6000);
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-emerald-800 transition hover:border-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        {state === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        {state === "copied" ? "Copied" : label}
      </button>
      <span role="status" className="text-[13px] text-ink-2">
        {state === "copied" && "Now replace the figures with your own."}
        {state === "failed" && "Your browser blocked copying. Select the line and copy it by hand."}
      </span>
    </div>
  );
}
