import { Link } from "react-router-dom";
import { documentedScienceIntro, productLines } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function DocumentedScienceSection() {
  return (
    <section className="scroll-mt-24" id="documented-science" aria-labelledby="science-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-moss">
            {documentedScienceIntro.eyebrow}
          </p>
          <h2
            id="science-title"
            className="font-display text-3xl font-semibold text-parchment md:text-4xl"
          >
            {documentedScienceIntro.headline}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">
            {documentedScienceIntro.intro}
          </p>
          <blockquote className="border-l-2 border-moss/50 pl-5 text-sm italic text-parchment/90">
            {documentedScienceIntro.supportLine}
          </blockquote>
        </div>
        <div className="rounded-[2rem] border border-white/[0.08] bg-surface/40 p-6 shadow-panel md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {productLines.map((line) => (
              <article
                key={line.id}
                className="rounded-[1.5rem] border border-white/[0.08] bg-canvas/85 px-5 py-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-2xl text-parchment">{line.name}</h3>
                  {line.advanced ? (
                    <span className="rounded-full border border-ember/35 bg-ember/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ember">
                      Advanced
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm font-medium text-moss">{line.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-subtle">{line.summary}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-parchment/70">
                  {line.platform}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 rounded-[2rem] border border-white/[0.08] bg-surface/35 p-6 shadow-panel md:flex md:items-center md:justify-between md:gap-8 md:p-8">
        <p className="max-w-3xl text-sm leading-relaxed text-subtle">
          {documentedScienceIntro.closingThesis}
        </p>
        <p className="mt-5 md:mt-0">
          <Link
            to="/documented-science"
            className="inline-flex rounded-full border border-moss/40 bg-moss/10 px-5 py-2.5 text-sm font-medium text-parchment transition hover:bg-moss/20"
          >
            Full mechanism narrative and references
          </Link>
        </p>
      </div>
    </section>
  );
}
