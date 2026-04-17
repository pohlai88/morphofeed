import { Link } from "react-router-dom";
import {
  documentedScienceIntro,
  productLines,
  scienceReferences,
  speciesMatrixSection,
} from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

function LineVisual({ tone }: { tone: number }) {
  const toneClass = [
    "from-[rgba(13,29,56,1)] to-[rgba(25,52,86,0.9)]",
    "from-[rgba(10,22,45,1)] to-[rgba(22,42,78,0.9)]",
    "from-[rgba(14,30,58,1)] to-[rgba(28,57,96,0.88)]",
  ][tone % 3]!;

  return (
    <div className={`relative h-28 overflow-hidden bg-gradient-to-br ${toneClass}`} aria-hidden>
      <div className="absolute left-[14%] top-[24%] h-12 w-12 rounded-full border border-white/18 bg-white/[0.03]" />
      <div className="absolute left-[38%] top-[22%] h-12 w-12 rounded-full border border-white/18 bg-white/[0.03]" />
      <div className="absolute inset-x-[16%] top-[52%] h-px rotate-[8deg] bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className="absolute inset-0 bg-grain opacity-20" />
    </div>
  );
}

export function DocumentedScienceSection() {
  return (
    <section className="scroll-mt-24" id="documented-science" aria-labelledby="science-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-5">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {documentedScienceIntro.eyebrow}
          </p>
          <h2
            id="science-title"
            className="max-w-[9ch] font-display text-[2.65rem] font-semibold leading-[0.94] tracking-tight text-parchment md:text-[3.75rem]"
          >
            {documentedScienceIntro.headline}
          </h2>
          <p className="max-w-xl text-sm leading-8 text-subtle lg:text-base">{documentedScienceIntro.intro}</p>
          <blockquote className="max-w-xl border-l border-brand-500/55 pl-5 text-sm italic leading-8 text-parchment/92">
            {documentedScienceIntro.supportLine}
          </blockquote>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="rounded-full border border-brand-500/22 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-brand-300">
              {productLines.length} product lines
            </span>
            <span className="rounded-full border border-brand-500/22 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-brand-300">
              {scienceReferences.length} reference links
            </span>
            <span className="rounded-full border border-brand-500/22 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-brand-300">
              {speciesMatrixSection.rows.length} application contexts
            </span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {productLines.map((line, index) => (
            <article
              key={line.id}
              className="overflow-hidden rounded-[1.65rem] border border-white/[0.08] bg-canvas/88 shadow-panel transition duration-300 hover:border-white/[0.12]"
            >
              <LineVisual tone={index} />
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-brand-300/85">{String(index + 1).padStart(2, "0")}</span>
                  {line.advanced ? (
                    <span className="rounded-full border border-ember/35 bg-ember/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ember">
                      Advanced
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-display text-[1.75rem] leading-[0.98] tracking-tight text-parchment">
                  {line.name}
                </h3>
                <p className="mt-3 text-sm font-medium leading-6 text-brand-300">{line.tagline}</p>
                <p className="mt-4 line-clamp-4 text-sm leading-7 text-subtle">{line.summary}</p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-parchment/65">
                  {line.platform}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-[2rem] border border-white/[0.08] bg-surface/35 p-6 shadow-panel md:flex md:items-center md:justify-between md:gap-8 md:p-8">
        <p className="max-w-3xl text-sm leading-8 text-subtle">{documentedScienceIntro.closingThesis}</p>
        <p className="mt-5 shrink-0 md:mt-0">
          <Link
            to="/documented-science"
            className="inline-flex rounded-full border border-brand-500/30 bg-brand-500/10 px-5 py-3 text-sm font-medium text-parchment transition hover:bg-brand-500/18"
          >
            Full mechanism narrative and references
          </Link>
        </p>
      </div>
    </section>
  );
}
