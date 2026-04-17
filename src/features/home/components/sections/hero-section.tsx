import { MorphologyField } from "@/components/visuals/morphology-field";
import { hero, thesis } from "@/content/morphofeed";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-surface/40"
      aria-labelledby="hero-heading"
    >
      <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <div className="relative z-10 flex flex-col justify-center px-6 py-14 md:px-10 md:py-20 lg:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-brand-400">MorphoFeed</p>
          <h1
            id="hero-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-parchment md:text-5xl lg:text-[2.75rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-subtle">{hero.subheadline}</p>
          <p className="mt-10 max-w-xl border-l-2 border-brand-600/50 pl-5 font-display text-lg italic text-parchment/90">
            {thesis.structural}
          </p>
        </div>
        <div className="relative min-h-[280px] bg-canvas lg:min-h-[420px]">
          <MorphologyField className="h-full w-full object-cover opacity-95" />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-canvas/20 via-transparent to-transparent"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
