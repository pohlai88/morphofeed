import { PhotoCredit } from "@/components/media/photo-credit";
import { ProductLineMechanismDiagram } from "@/components/visuals/documented-science/mechanism-diagram";
import { ScienceProductLinesDiagram } from "@/components/visuals/home/science-product-lines-diagram";
import { documentedScienceHeroVisual, documentedScienceIntro, productLines, scienceReferences } from "@/content/morphofeed";
import { PRODUCT_LINE_HERO } from "@/content/photo-assets";
import { FIGURE_SHELL, VISUAL_BAND_MIN_HEIGHT } from "@/design/content-balance";

export function DocumentedSciencePage() {
  return (
    <article className="space-y-16 md:space-y-24">
      <header
        className={`relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-surface/35 shadow-panel ${VISUAL_BAND_MIN_HEIGHT}`}
      >
        <img
          src={documentedScienceHeroVisual.src}
          alt={documentedScienceHeroVisual.alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(9,10,12,0.92)_0%,rgba(9,10,12,0.55)_44%,rgba(9,10,12,0.25)_100%)]"
          aria-hidden
        />
        <div className="absolute inset-0 bg-grain opacity-20" aria-hidden />
        <PhotoCredit
          credit={documentedScienceIntro.heroPhotoCredit}
          className="absolute bottom-4 left-6 z-10 max-w-[14rem]"
        />
        <div className="relative grid h-full min-h-[inherit] gap-10 p-6 pb-14 md:p-10 xl:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] xl:items-center">
          <div className="flex max-w-xl flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-moss">{documentedScienceIntro.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.02] text-parchment md:text-5xl">
              {documentedScienceIntro.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-parchment/88 md:text-lg">{documentedScienceIntro.shortIntro}</p>
            <blockquote className="mt-8 border-l-2 border-moss/50 pl-5 font-display text-lg italic text-parchment/95">
              {documentedScienceIntro.supportLine}
            </blockquote>
            <details className="mt-6 rounded-2xl border border-white/[0.08] bg-canvas/55 p-4 text-sm text-subtle backdrop-blur-sm">
              <summary className="cursor-pointer font-medium text-brand-200">Full positioning</summary>
              <p className="mt-3 leading-relaxed">{documentedScienceIntro.intro}</p>
            </details>
          </div>
          <div className={`${FIGURE_SHELL} relative flex min-h-[14rem] flex-col justify-center bg-canvas/70 p-4 md:min-h-[20rem]`}>
            <ScienceProductLinesDiagram lineCount={productLines.length} className="mx-auto max-h-[min(48vh,320px)]" />
          </div>
        </div>
      </header>

      <div className="space-y-20 md:space-y-28">
        {productLines.map((line) => (
          <section
            key={line.id}
            id={line.id}
            className="scroll-mt-28 border-t border-white/[0.06] pt-16 md:pt-20"
            aria-labelledby={`heading-${line.id}`}
          >
            <div className="grid gap-10 xl:grid-cols-[minmax(0,0.66fr)_minmax(0,0.34fr)] xl:items-start xl:gap-12">
              <div className={`${FIGURE_SHELL} relative overflow-hidden`}>
                <div className="grid gap-0 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
                  <div className="relative min-h-[14rem] md:min-h-[18rem]">
                    <img
                      src={line.photo.src}
                      alt={line.photo.alt}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(9,10,12,0.75)_100%)]" />
                    <PhotoCredit credit={line.photo.credit} className="absolute bottom-3 left-3 right-3" />
                  </div>
                  <div className="flex items-center justify-center bg-canvas/90 p-4 md:p-6">
                    <ProductLineMechanismDiagram lineId={line.id} />
                  </div>
                </div>
              </div>

              <div className="space-y-5">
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

                <p className="text-lg font-medium leading-snug text-parchment">{line.teaserLine}</p>

                <details className="rounded-2xl border border-white/[0.08] bg-surface/40 p-5">
                  <summary className="cursor-pointer font-medium text-brand-200">Mechanism, impact, and proof</summary>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-subtle">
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
                </details>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section
        className="grid gap-8 overflow-hidden rounded-[2rem] border border-white/[0.08] bg-surface/50 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:items-center"
        aria-labelledby="closing-thesis"
      >
        <div className="relative min-h-[12rem] md:min-h-[16rem]">
          <img
            src={PRODUCT_LINE_HERO.peptiCore.src}
            alt={PRODUCT_LINE_HERO.peptiCore.alt}
            className="absolute inset-0 h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent md:bg-gradient-to-r" />
        </div>
        <div className="p-8 md:p-10">
          <h2 id="closing-thesis" className="font-display text-2xl text-parchment md:text-3xl">
            Intervention architectures
          </h2>
          <p className="mt-4 text-lg font-medium text-parchment/90">{documentedScienceIntro.shortClosingThesis}</p>
          <details className="mt-5 text-sm text-subtle">
            <summary className="cursor-pointer font-medium text-brand-200">Read full thesis</summary>
            <p className="mt-3 leading-relaxed">{documentedScienceIntro.closingThesis}</p>
          </details>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/[0.08] bg-surface/50 p-8 md:p-10" aria-labelledby="refs-heading">
        <h2 id="refs-heading" className="font-display text-2xl text-parchment">
          Scientific support
        </h2>
        <ul className="mt-6 columns-1 gap-3 text-sm md:columns-2">
          {scienceReferences.map((ref) => (
            <li key={ref.url} className="mb-3 break-inside-avoid">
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
