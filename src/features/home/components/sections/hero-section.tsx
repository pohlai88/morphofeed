import { Link } from "react-router-dom";
import { MorphologyField } from "@/components/visuals/morphology-field";
import { hero, thesis } from "@/content/morphofeed";

const SIGNALS = [
  "Mechanism-led",
  "Commercially structured",
  "Science-documented",
  "Built for modern feed systems",
] as const;

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-surface/55 shadow-panel"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 bg-hero-mesh opacity-65" aria-hidden />
      <div className="absolute inset-0 bg-grain opacity-28" aria-hidden />
      <div
        className="pointer-events-none absolute left-[8%] top-[6%] h-[22rem] w-[22rem] rounded-full bg-brand-500/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-4%] top-[8%] h-[26rem] w-[26rem] rounded-full bg-brand-300/7 blur-3xl"
        aria-hidden
      />

      <div className="relative grid gap-8 p-6 md:p-8 xl:grid-cols-[minmax(0,0.43fr)_minmax(0,0.57fr)] xl:items-center xl:p-10">
        <div className="relative z-10 flex flex-col justify-center">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-brand-500/55" />
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-400">
              MorphoFeed
            </p>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 max-w-[9ch] font-display text-[3rem] font-semibold leading-[0.93] tracking-tight text-parchment md:text-[4.3rem] xl:text-[5rem]"
          >
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-subtle md:text-[1.08rem]">
            {hero.shortSubheadline}
          </p>

          <details className="mt-4 max-w-xl rounded-2xl border border-white/[0.08] bg-canvas/55 p-4 text-sm text-subtle backdrop-blur-sm">
            <summary className="cursor-pointer font-medium text-brand-200">Expand positioning</summary>
            <p className="mt-3 leading-relaxed">{hero.subheadline}</p>
          </details>

          <p className="mt-8 max-w-xl border-l border-brand-500/55 pl-5 font-display text-[1.15rem] italic leading-relaxed text-brand-200 md:text-[1.35rem]">
            {thesis.structural}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-canvas shadow-[0_12px_36px_rgba(201,166,104,0.24)] transition hover:bg-brand-400"
            >
              Explore product lines
            </Link>
            <Link
              to="/documented-science"
              className="rounded-full border border-white/[0.14] bg-canvas/35 px-6 py-3 text-sm font-medium text-parchment transition hover:bg-white/[0.05]"
            >
              View documented science
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-canvas/82 shadow-panel">
          <MorphologyField className="aspect-[9/6.15] h-auto min-h-[26rem] w-full object-cover" />

          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.01),transparent_22%,rgba(9,10,12,0.06)_56%,rgba(9,10,12,0.28)_100%)]" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.03]" />

          <div className="absolute inset-x-5 bottom-5 grid gap-3 md:grid-cols-[minmax(0,0.47fr)_minmax(0,0.53fr)]">
            <div className="rounded-[1.25rem] border border-white/[0.08] bg-canvas/74 px-4 py-4 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brand-400">
                Founding thesis
              </p>
              <p className="mt-3 font-display text-[1.25rem] leading-tight text-parchment">
                {thesis.structural}
              </p>
            </div>

            <div className="rounded-[1.25rem] border border-white/[0.08] bg-canvas/74 px-4 py-4 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brand-400">
                Commercial answer
              </p>
              <p className="mt-3 text-sm leading-7 text-parchment/90">
                {thesis.finalAnswer}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative grid gap-px border-t border-white/[0.06] bg-white/[0.03] md:grid-cols-2 xl:grid-cols-4">
        {SIGNALS.map((signal) => (
          <div
            key={signal}
            className="flex items-center gap-3 bg-canvas/22 px-5 py-4 text-sm text-subtle"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-500/30 text-[10px] text-brand-300">
              •
            </span>
            <span>{signal}</span>
          </div>
        ))}
      </div>
    </section>
  );
}