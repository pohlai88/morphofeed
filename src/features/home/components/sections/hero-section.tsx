import { MorphologyField } from "@/components/visuals/morphology-field";
import { hero, thesis } from "@/content/morphofeed";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-surface/55 shadow-panel"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 bg-hero-mesh opacity-80" aria-hidden />
      <div className="absolute inset-0 bg-grain opacity-40" aria-hidden />
      <div className="relative grid gap-8 p-6 md:p-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-center lg:p-10">
        <div className="relative z-10 flex flex-col justify-center lg:max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-brand-400">
            MorphoFeed
          </p>
          <h1
            id="hero-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-parchment md:text-5xl lg:text-[3.35rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-subtle">{hero.subheadline}</p>
          <p className="mt-10 max-w-xl border-l-2 border-brand-600/50 pl-5 font-display text-lg italic text-parchment/90">
            {thesis.structural}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#product-architecture"
              className="rounded-full border border-brand-600/40 bg-brand-600/10 px-5 py-2.5 text-sm font-medium text-brand-200 transition hover:bg-brand-600/20"
            >
              View architecture
            </a>
            <a
              href="#documented-science"
              className="rounded-full border border-white/[0.1] bg-canvas/40 px-5 py-2.5 text-sm font-medium text-parchment transition hover:bg-white/[0.05]"
            >
              Documented science
            </a>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-canvas/80 shadow-panel">
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-700/10 via-transparent to-ember/10"
            aria-hidden
          />
          <MorphologyField className="aspect-[9/6] h-auto w-full object-cover opacity-95" />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-x-5 bottom-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-[1.25rem] border border-white/[0.08] bg-canvas/80 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-subtle">
                Thesis
              </p>
              <p className="mt-2 font-display text-lg leading-tight text-parchment">
                {thesis.structural}
              </p>
            </div>
            <div className="rounded-[1.25rem] border border-white/[0.08] bg-canvas/80 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-subtle">
                Outcome
              </p>
              <p className="mt-2 text-sm leading-relaxed text-brand-200/95">
                {thesis.finalAnswer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
