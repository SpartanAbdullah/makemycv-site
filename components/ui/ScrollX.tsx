"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A box that scrolls sideways when what is in it is wider than the page (a
 * table on a phone), so the page itself never does. It takes keyboard focus
 * only while it really scrolls: somebody without a touch screen can reach the
 * hidden columns with the arrow keys, and nobody tabs through a box that fits.
 */
export function ScrollX({
  label,
  className = "",
  children,
}: {
  /** What a screen reader calls the box, for example "Salary table". */
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setScrolls(el.scrollWidth > el.clientWidth + 1);
    read();
    const seen = new ResizeObserver(read);
    seen.observe(el);
    if (el.firstElementChild) seen.observe(el.firstElementChild);
    return () => seen.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
      {...(scrolls ? { tabIndex: 0, role: "group", "aria-label": label } : {})}
    >
      {children}
    </div>
  );
}
