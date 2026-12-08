/**
 * How a template's page is built, read from its content tags. This is the
 * same split the builder's picker draws (`badges` in the app repo's
 * `lib/templates/index.tsx`): single-column layouts are "ATS-Friendly",
 * sidebar and two-column layouts are "Design-led".
 *
 * A photo does not change the class. Until 2026-12 the cards on /templates
 * and on the home page gave photo templates a third label, "Photo-first", in
 * place of this one, so a visitor could not tell that Gulf Standard, Banner
 * and Professional Photo are single-column or that Onyx and Sandstone are
 * not. The photo has its own signals: the "With photo" filter and the
 * with / without switch under the card.
 *
 * Kept apart from `lib/templates.ts` on purpose: that file imports the
 * Velite data, and this one is used by a client component.
 */
export type TemplateStructure = "ats" | "design";

export const STRUCTURE_LABEL: Record<TemplateStructure, string> = {
  ats: "ATS-Friendly",
  design: "Design-led",
};

/* A template with neither tag is treated as design-led: the card must never
   say "ATS-Friendly" about a layout nobody tagged as single-column. */
export function templateStructure(tags: readonly string[]): TemplateStructure {
  return tags.includes("ATS-safe") || tags.includes("ATS-Friendly")
    ? "ats"
    : "design";
}
