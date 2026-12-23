import type { ProMomentId } from "@/lib/pro/moments";
import type { ProThreadId } from "@/lib/pro/threads";
import { ProCard } from "./ProCard";

/**
 * One MakeMyCV Pro card as a band of its own between two sections of a page
 * (23 Dec 2026, this site only). One for each page, after the free thing the
 * page is about, never before it. `className` is the paper of the section
 * above or below, so the band does not read as a third colour.
 */
export function ProBand({ id, thread, className = "bg-paper" }: { id: ProMomentId; thread?: ProThreadId; className?: string }) {
  return (
    <section className={`${className} py-10 md:py-14`} aria-label="MakeMyCV Pro">
      <div className="mx-auto max-w-4xl px-6">
        <ProCard id={id} thread={thread} />
      </div>
    </section>
  );
}
