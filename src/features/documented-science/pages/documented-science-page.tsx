import { documentedScienceIntro, productLines, scienceReferences } from "@/content/morphofeed";

export function DocumentedSciencePage() {
  return (
    <article className="space-y-16">
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-moss">
          {documentedScienceIntro.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-parchment md:text-5xl">
          {documentedScienceIntro.headline}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-subtle">{documentedScienceIntro.intro}</p>
        <blockquote className="mt-8 border-l-2 border-moss/50 pl-5 font-display text-xl italic text-parchment/95">
          {documentedScienceIntro.supportLine}
        </blockquote>
      </header>

      <div className="space-y-16">
        {productLines.map((line) => (
          <section
            key={line.id}
            id={line.id}
            className="scroll-mt-28 border-t border-white/[0.06] pt-16"
            aria-labelledby={`heading-${line.id}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2
                  id={`heading-${line.id}`}
                  className="font-display text-3xl text-brand-200 md:text-4xl"
                >
                  {line.name}
                </h2>
                <p className="mt-1 text-moss">{line.tagline}</p>
                <p className="mt-2 font-mono text-xs text-subtle">Platform: {line.platform}</p>
              </div>
              {line.advanced ? (
                <span className="rounded-full border border-ember/40 bg-ember/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ember">
                  Advanced commercial line
                </span>
              ) : null}
            </div>
            <div className="mt-8 space-y-6 text-subtle leading-relaxed">
              <div>
                <h3 className="font-medium text-parchment">Mechanism</h3>
                <p className="mt-2">{line.summary}</p>
              </div>
              <div>
                <h3 className="font-medium text-parchment">Why this matters</h3>
                <p className="mt-2">{line.whyItMatters}</p>
              </div>
              <div>
                <h3 className="font-medium text-parchment">Website proof line</h3>
                <p className="mt-2 text-parchment/90">{line.proofLine}</p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section
        className="rounded-[2rem] border border-white/[0.08] bg-surface/50 p-8 md:p-10"
        aria-labelledby="closing-thesis"
      >
        <h2 id="closing-thesis" className="font-display text-2xl text-parchment">
          Intervention architectures
        </h2>
        <p className="mt-4 text-subtle leading-relaxed">{documentedScienceIntro.closingThesis}</p>
      </section>

      <section
        className="rounded-[2rem] border border-white/[0.08] bg-surface/50 p-8 md:p-10"
        aria-labelledby="refs-heading"
      >
        <h2 id="refs-heading" className="font-display text-2xl text-parchment">
          Scientific support
        </h2>
        <p className="mt-3 text-sm text-subtle">
          Built on published work covering quorum sensing, biofilms, organic acids, bacteriocins,
          postbiotics, phage–biofilm interaction, and LAB bioactives.
        </p>
        <ul className="mt-6 space-y-3 text-sm">
          {scienceReferences.map((ref) => (
            <li key={ref.url}>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-400 underline-offset-4 transition hover:text-brand-300 hover:underline"
              >
                {ref.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
