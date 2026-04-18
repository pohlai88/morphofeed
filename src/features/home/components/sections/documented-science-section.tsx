import { Link } from "react-router-dom";
import { PhotoCredit } from "@/components/media/photo-credit";
import { ProductLineMechanismDiagram } from "@/components/visuals/documented-science/mechanism-diagram";
import { ScienceProductLinesDiagram } from "@/components/visuals/home/science-product-lines-diagram";
import { documentedScienceHeroVisual, documentedScienceIntro, productLines, scienceReferences } from "@/content/morphofeed";
import { FIGURE_SHELL } from "@/design/content-balance";

function ScienceHeroVisual() {
  return (
    <div className={`${FIGURE_SHELL} relative min-h-[min(52vh,420px)] overflow-hidden`}>
      <img
        src={documentedScienceHeroVisual.src}
        alt={documentedScienceHeroVisual.alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,10,12,0.1)_0%,rgba(9,10,12,0.55)_55%,rgba(9,10,12,0.88)_100%)]" />
      <div className="absolute inset-0 bg-grain opacity-25" />
      <div className="relative flex h-full min-h-[inherit] flex-col justify-end p-5 md:p-7">
        <ScienceProductLinesDiagram lineCount={productLines.length} className="mx-auto mb-4 max-h-[min(36vh,240px)] w-full" />
        <PhotoCredit credit={documentedScienceIntro.heroPhotoCredit} className="relative z-10" />
      </div>
    </div>
  );
}

function ScienceLineVisual({ src, alt, tone }: { src: string; alt: string; tone: string }) {
  return (
    <div className="relative aspect-[1.35/0.92] overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className={`absolute inset-0 ${tone}`} />
      <div className="absolute inset-0 bg-grain opacity-15" />
    </div>
  );
}

export function DocumentedScienceSection() {
  return (
    <article className="space-y-12 md:space-y-16">
      <header className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-surface/40 shadow-panel">
        <div className="absolute inset-0 bg-hero-mesh opacity-55" aria-hidden />
        <div className="absolute inset-0 bg-grain opacity-25" aria-hidden />
        <div
          className="pointer-events-none absolute left-[10%] top-[6%] h-[24rem] w-[24rem] rounded-full bg-brand-500/8 blur-3xl"
          aria-hidden
        />
        <div className="relative grid gap-8 p-6 md:p-8 xl:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] xl:items-center xl:p-10">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-px w-16 bg-brand-500/55" />
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
                {documentedScienceIntro.eyebrow}
              </p>
            </div>

            <h1 className="max-w-[10ch] font-display text-[2.9rem] font-semibold leading-[0.94] tracking-tight text-parchment md:text-[4.15rem]">
              {documentedScienceIntro.headline}
            </h1>

            <p className="max-w-xl text-sm leading-8 text-subtle lg:text-base">
              {documentedScienceIntro.shortIntro}
            </p>

            <blockquote className="max-w-xl border-l border-brand-500/55 pl-5 text-sm italic leading-8 text-parchment/92">
              {documentedScienceIntro.supportLine}
            </blockquote>

            <details className="max-w-xl rounded-2xl border border-white/[0.08] bg-canvas/55 p-4 text-sm text-subtle backdrop-blur-sm">
              <summary className="cursor-pointer font-medium text-brand-200">Full positioning</summary>
              <p className="mt-3 leading-relaxed">{documentedScienceIntro.intro}</p>
            </details>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-full border border-brand-500/22 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-brand-300">
                {productLines.length} product lines
              </span>
              <span className="rounded-full border border-brand-500/22 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-brand-300">
                {scienceReferences.length} reference links
              </span>
            </div>
          </div>

          <ScienceHeroVisual />
        </div>
      </header>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {productLines.map((line, index) => {
          const toneClass = [
            "bg-[linear-gradient(180deg,rgba(10,10,12,0.04)_0%,rgba(10,10,12,0.12)_48%,rgba(10,10,12,0.34)_100%)]",
            "bg-[linear-gradient(180deg,rgba(24,22,52,0.14)_0%,rgba(10,10,12,0.1)_46%,rgba(10,10,12,0.3)_100%)]",
            "bg-[linear-gradient(180deg,rgba(10,10,12,0.06)_0%,rgba(10,10,12,0.1)_46%,rgba(10,10,12,0.28)_100%)]",
          ][index % 3]!;

          return (
            <section
              key={line.id}
              id={line.id}
              aria-labelledby={`heading-${line.id}`}
              className="group overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-canvas/90 shadow-panel transition duration-300 hover:border-white/[0.12] hover:shadow-[0_24px_72px_rgba(0,0,0,0.36)]"
            >
              <ScienceLineVisual src={line.photo.src} alt={line.photo.alt} tone={toneClass} />

              <div className="border-t border-white/[0.06] bg-canvas/88 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-brand-300/85">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {line.advanced ? (
                    <span className="rounded-full border border-ember/35 bg-ember/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ember">
                      Advanced
                    </span>
                  ) : null}
                </div>

                <h2
                  id={`heading-${line.id}`}
                  className="mt-4 font-display text-[1.9rem] leading-[0.98] tracking-tight text-parchment"
                >
                  {line.name}
                </h2>

                <p className="mt-3 text-sm font-medium leading-6 text-brand-300">{line.tagline}</p>

                <p className="mt-4 text-sm font-medium leading-snug text-parchment/92">{line.teaserLine}</p>

                <div className="mt-4 flex justify-center py-2">
                  <ProductLineMechanismDiagram lineId={line.id} className="max-h-36" />
                </div>

                <details className="mt-4 rounded-xl border border-white/[0.06] bg-canvas/60 p-4 text-sm leading-7 text-subtle">
                  <summary className="cursor-pointer font-medium text-brand-200">Mechanism, impact, proof</summary>
                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="font-medium uppercase tracking-[0.16em] text-parchment/78">Mechanism</p>
                      <p className="mt-2">{line.summary}</p>
                    </div>
                    <div>
                      <p className="font-medium uppercase tracking-[0.16em] text-parchment/78">Why this matters</p>
                      <p className="mt-2">{line.whyItMatters}</p>
                    </div>
                    <div>
                      <p className="font-medium uppercase tracking-[0.16em] text-parchment/78">Proof line</p>
                      <p className="mt-2 text-parchment/88">{line.proofLine}</p>
                    </div>
                  </div>
                </details>

                <PhotoCredit credit={line.photo.credit} className="mt-4" />

                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-parchment/65">
                  {line.platform}
                </p>
              </div>
            </section>
          );
        })}
      </section>

      <section
        className="rounded-[2rem] border border-white/[0.08] bg-surface/35 p-6 shadow-panel md:p-8"
        aria-labelledby="closing-thesis"
      >
        <div className="md:flex md:items-start md:justify-between md:gap-8">
          <div>
            <h2 id="closing-thesis" className="font-display text-[2rem] text-parchment md:text-[2.4rem]">
              Intervention architectures
            </h2>
            <p className="mt-4 max-w-4xl text-base font-medium leading-relaxed text-parchment/90 md:text-lg">
              {documentedScienceIntro.shortClosingThesis}
            </p>
            <details className="mt-4 max-w-4xl text-sm text-subtle">
              <summary className="cursor-pointer font-medium text-brand-200">Read full thesis</summary>
              <p className="mt-3 leading-8">{documentedScienceIntro.closingThesis}</p>
            </details>
          </div>

          <p className="mt-5 shrink-0 md:mt-0">
            <Link
              to="/"
              className="inline-flex rounded-full border border-brand-500/30 bg-brand-500/10 px-5 py-3 text-sm font-medium text-parchment transition hover:bg-brand-500/18"
            >
              Return to homepage
            </Link>
          </p>
        </div>
      </section>

      <section
        className="rounded-[2rem] border border-white/[0.08] bg-surface/35 p-6 shadow-panel md:p-8"
        aria-labelledby="refs-heading"
      >
        <div className="md:flex md:items-start md:justify-between md:gap-8">
          <div>
            <h2 id="refs-heading" className="font-display text-[2rem] text-parchment md:text-[2.4rem]">
              Scientific support
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-8 text-subtle md:text-base">
              Built on published work covering quorum sensing, biofilms, organic acids,
              bacteriocins, postbiotics, phage–biofilm interaction, and LAB bioactives.
            </p>
          </div>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {scienceReferences.map((ref, index) => (
            <li
              key={ref.url}
              className="rounded-[1.45rem] border border-white/[0.08] bg-canvas/88 p-5"
            >
              <p className="font-mono text-[11px] text-brand-300/85">
                {String(index + 1).padStart(2, "0")}
              </p>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block font-display text-[1.35rem] leading-tight text-parchment transition hover:text-brand-300"
              >
                {ref.label}
              </a>
              <p className="mt-4">
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-brand-300 transition hover:text-brand-200"
                >
                  Open reference →
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}