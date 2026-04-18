import type { ReactNode } from "react";
import { FIGURE_SHELL, VISUAL_PRIMARY_GRID } from "@/design/content-balance";

type VisualSplitSectionProps = {
  /** Left/top: headings + concise copy (~30%). */
  copy: ReactNode;
  /** Right/bottom: photography, diagrams, or illustration (~70%). */
  visual: ReactNode;
  /** Extra classes on the outer section element. */
  className?: string;
  /** Optional id for aria-labelledby. */
  id?: string;
  labelledBy?: string;
};

/**
 * Standard homepage / inner-page band: text column + dominant visual column on `xl`.
 */
export function VisualSplitSection({
  copy,
  visual,
  className = "",
  id,
  labelledBy,
}: VisualSplitSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${VISUAL_PRIMARY_GRID} ${className}`.trim()}
    >
      <div className="flex flex-col justify-center">{copy}</div>
      <div className={FIGURE_SHELL}>{visual}</div>
    </section>
  );
}
