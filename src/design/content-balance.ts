/**
 * Visual-first presentation rules (~70% visual / ~30% text per section band).
 * Use these constants in Tailwind `className` strings so layout stays consistent.
 *
 * Exceptions (may exceed text ratio when required):
 * - Legal, compliance, or regulatory copy
 * - Scientific reference lists (compact footer / secondary panels)
 * - Expandable `<details>` / screen-reader-only full text (counts as available, not as “visible ink”)
 */

/** Desktop: copy column ~30–36% / visual column ~64–70% (matches existing home sections). */
export const VISUAL_PRIMARY_GRID =
  "grid gap-8 xl:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] xl:items-stretch xl:gap-12";

/** Visual column dominates height on large screens (figure + diagram bands). */
export const VISUAL_BAND_MIN_HEIGHT = "min-h-[min(72vh,36rem)]";

/** Full-bleed media figure inside a rounded shell. */
export const FIGURE_SHELL =
  "relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-canvas/80 shadow-panel";
