import { productArchitectureSection, speciesMatrixSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function SpeciesSection() {
  const shortHeaders = productArchitectureSection.families.map((f) => f.shortLabel);

  return (
    <section className="scroll-mt-24" aria-labelledby="species-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {speciesMatrixSection.eyebrow}
          </p>
          <h2
            id="species-title"
            className="font-display text-3xl font-semibold text-parchment md:text-4xl"
          >
            {speciesMatrixSection.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">
            {speciesMatrixSection.intro}
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/[0.08] bg-surface/40 p-6 shadow-panel md:p-8">
          <div className="flex flex-wrap gap-2">
            {shortHeaders.map((header) => (
              <span
                key={header}
                className="rounded-full border border-brand-700/35 bg-brand-900/20 px-3 py-1 text-xs font-medium text-brand-200"
              >
                {header}
              </span>
            ))}
          </div>
          <ol className="mt-6 grid gap-3">
            {speciesMatrixSection.rows.map((row, index) => (
              <li
                key={row.context}
                className="rounded-[1.25rem] border border-white/[0.08] bg-canvas/85 px-4 py-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
                  {(index + 1).toString().padStart(2, "0")}
                </p>
                <p className="mt-2 font-display text-xl leading-tight text-parchment">
                  {row.context}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mt-8 overflow-x-auto rounded-[2rem] border border-white/[0.08] bg-surface/35 p-1 shadow-panel">
        <table className="w-full min-w-[1100px] border-collapse overflow-hidden rounded-[calc(2rem-1px)] text-left text-xs md:text-sm">
          <thead>
            <tr className="border-b border-white/[0.08] bg-raised/60">
              <th className="sticky left-0 z-10 min-w-[200px] bg-raised/90 px-3 py-3 font-medium text-parchment">
                Application context
              </th>
              {shortHeaders.map((h) => (
                <th
                  key={h}
                  className="min-w-[140px] px-2 py-3 align-bottom font-display text-[13px] font-semibold leading-tight text-brand-300"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {speciesMatrixSection.rows.map((row) => (
              <tr key={row.context} className="border-b border-white/[0.05] last:border-0">
                <th className="sticky left-0 z-10 bg-canvas/95 px-3 py-3 text-left font-medium text-parchment">
                  {row.context}
                </th>
                {row.cells.map((cell, i) => (
                  <td key={i} className="px-2 py-3 align-top text-subtle leading-snug">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
