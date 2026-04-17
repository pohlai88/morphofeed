import { Link } from "react-router-dom";
import {
  documentedScienceIntro,
  productLines,
  scienceReferences,
  speciesMatrixSection,
} from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function DocumentedScienceSection() {
  const scienceSignals = [
    `${productLines.length} product lines`,
    `${scienceReferences.length} reference links`,
    `${speciesMatrixSection.rows.length} application contexts`,
  ] as const;

  return (
    <section className="scroll-mt-24" id="documented-science" aria-labelledby="science-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {documentedScienceIntro.eyebrow}
          </p>
          <h2
            id="science-title"
            className="font-display text-3xl font-semibold leading-[1.04] text-parchment md:text-4xl lg:text-[3.7rem]"
          >
            {documentedScienceIntro.headline}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">
            {documentedScienceIntro.intro}
          </p>
          <blockquote className="border-l border-brand-500/45 pl-5 text-sm italic leading-relaxed text-parchment/90">
            {documentedScienceIntro.supportLine}
          </blockquote>
          <div className="flex flex-wrap gap-2 pt-1">
            {scienceSignals.map((signal) => (
              <span
                key={signal}
                className="rounded-full border border-white/[0.08] bg-surface/45 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-brand-300"
              >
                {signal}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {productLines.map((line, index) => (
              <article
                key={line.id}
                className="overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-surface/35 shadow-panel"
              >
                <div className="relative h-40 overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(circle_at_72%_20%,rgba(201,166,104,0.14),transparent_20%),linear-gradient(155deg,rgba(10,13,18,1)_0%,rgba(17,25,37,0.96)_50%,rgba(31,55,76,0.88)_100%)]">
                  <div className="absolute inset-0 bg-grain opacity-25" aria-hidden />
                  <div className="absolute left-[12%] top-[24%] h-20 w-20 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-xl" aria-hidden />
                  <div className="absolute right-[12%] bottom-[18%] h-24 w-24 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl" aria-hidden />
                  <div className="absolute left-[16%] top-[52%] h-px w-[58%] rotate-[11deg] bg-gradient-to-r from-transparent via-white/18 to-transparent" aria-hidden />
                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-300">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                    {line.advanced ? (
                      <span className="rounded-full border border-ember/35 bg-ember/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ember">
                        Advanced
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display text-2xl leading-tight text-parchment">{line.name}</h3>
                  <p className="mt-2 text-sm font-medium text-brand-300">{line.tagline}</p>
                  <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-subtle">{line.summary}</p>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-parchment/60">
                    {line.platform}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-[2rem] border border-white/[0.08] bg-surface/30 p-6 shadow-panel md:p-7">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {scienceReferences.slice(0, 4).map((ref) => (
                <div key={ref.label} className="font-display text-xl text-parchment/82 md:text-2xl">
                  {ref.label.split(" ")[0]}
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-subtle">{documentedScienceIntro.closingThesis}</p>
            <div className="mt-6">
              <Link
                to="/documented-science"
                className="inline-flex rounded-full border border-brand-500/35 bg-brand-600/10 px-5 py-2.5 text-sm font-medium text-parchment transition hover:bg-brand-600/20"
              >
                Full mechanism narrative and references
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
