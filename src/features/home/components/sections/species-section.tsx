import { productArchitectureSection, speciesMatrixSection } from "@/content/morphofeed";

export function SpeciesSection() {
  const shortHeaders = productArchitectureSection.families.map((f) => f.shortLabel);

  return (
    <section className="scroll-mt-24" aria-labelledby="species-title">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
        {speciesMatrixSection.eyebrow}
      </p>
      <h2
        id="species-title"
        className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl"
      >
        {speciesMatrixSection.title}
      </h2>
      <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{speciesMatrixSection.intro}</p>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-white/[0.08]">
        <table className="w-full min-w-[1100px] border-collapse text-left text-xs md:text-sm">
          <thead>
            <tr className="border-b border-white/[0.08] bg-raised/50">
              <th className="sticky left-0 z-10 min-w-[200px] bg-raised/90 px-3 py-3 font-medium text-parchment">
                Application context
              </th>
              {shortHeaders.map((h) => (
                <th key={h} className="min-w-[140px] px-2 py-3 align-bottom font-display text-[13px] font-semibold leading-tight text-brand-300">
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
