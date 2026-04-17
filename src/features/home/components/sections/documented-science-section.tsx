import { Link } from "react-router-dom";
import { documentedScienceIntro, productLines } from "@/content/morphofeed";

export function DocumentedScienceSection() {
  return (
    <section className="scroll-mt-24" id="documented-science" aria-labelledby="science-title">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-moss">
        {documentedScienceIntro.eyebrow}
      </p>
      <h2
        id="science-title"
        className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl"
      >
        {documentedScienceIntro.headline}
      </h2>
      <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{documentedScienceIntro.intro}</p>
      <blockquote className="mt-8 border-l-2 border-moss/50 pl-5 text-sm italic text-parchment/90">
        {documentedScienceIntro.supportLine}
      </blockquote>
      <div className="mt-10 overflow-x-auto rounded-2xl border border-white/[0.06] bg-surface/40">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.08] bg-canvas/80 text-xs uppercase tracking-wider text-subtle">
              <th className="px-3 py-3 font-medium">Line</th>
              <th className="px-3 py-3 font-medium">Subsystem</th>
              <th className="px-3 py-3 font-mono text-[11px] font-medium">Platform</th>
              <th className="px-3 py-3 font-medium">Note</th>
            </tr>
          </thead>
          <tbody>
            {productLines.map((line) => (
              <tr key={line.id} className="border-b border-white/[0.04] last:border-0">
                <td className="px-3 py-3 align-top font-display text-brand-200">{line.name}</td>
                <td className="px-3 py-3 align-top text-subtle">{line.tagline}</td>
                <td className="px-3 py-3 align-top font-mono text-[11px] text-parchment/80">
                  {line.platform}
                </td>
                <td className="px-3 py-3 align-top">
                  {line.advanced ? (
                    <span className="inline-block rounded border border-ember/35 bg-ember/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ember">
                      Advanced commercial line
                    </span>
                  ) : (
                    <span className="text-subtle">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-center">
        <Link
          to="/documented-science"
          className="inline-flex rounded-full border border-moss/40 bg-moss/10 px-5 py-2.5 text-sm font-medium text-parchment transition hover:bg-moss/20"
        >
          Full mechanism narrative and references
        </Link>
      </p>
    </section>
  );
}
