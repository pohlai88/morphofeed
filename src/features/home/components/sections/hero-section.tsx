import { Link } from "react-router-dom";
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
      <div className="absolute inset-0 bg-hero-mesh opacity-80" aria-hidden />
      <div className="absolute inset-0 bg-grain opacity-35" aria-hidden />
      <div
        className="pointer-events-none absolute inset-y-0 left-[12%] w-[28rem] bg-[radial-gradient(circle_at_center,rgba(201,166,104,0.13),transparent_60%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[-5%] top-[5%] h-[26rem] w-[26rem] bg-[radial-gradient(circle_at_center,rgba(36,81,142,0.22),transparent_62%)] blur-3xl"
        aria-hidden
      />

      <div className="relative grid gap-8 p-6 md:p-8 xl:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] xl:items-center xl:p-10">
        <div className="relative z-10 flex flex-col justify-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-400">MorphoFeed</p>
          <h1
            id="hero-heading"
            className="mt-5 max-w-[10ch] font-display text-[2.9rem] font-semibold leading-[0.97] tracking-tight text-parchment md:text-[4.25rem] xl:text-[4.8rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-subtle md:text-[1.15rem]">{hero.subheadline}</p>

          <p className="mt-8 max-w-xl border-l border-brand-500/55 pl-5 font-display text-[1.2rem] italic leading-relaxed text-brand-200 md:text-[1.45rem]">
            {thesis.structural}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-canvas shadow-[0_12px_36px_rgba(201,166,104,0.26)] transition hover:bg-brand-400"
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

        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-canvas/80 shadow-panel">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(201,166,104,0.18),transparent_18%),radial-gradient(circle_at_65%_62%,rgba(23,67,126,0.35),transparent_28%),linear-gradient(145deg,rgba(8,10,13,1)_0%,rgba(15,20,29,0.98)_48%,rgba(13,32,58,0.92)_100%)]" />
          <div className="absolute inset-0 bg-grain opacity-35" />

          <div className="relative aspect-[9/7] min-h-[26rem]">
            <div className="absolute left-[10%] top-[18%] h-28 w-28 rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-md md:h-36 md:w-36" />
            <div className="absolute right-[10%] top-[34%] h-40 w-40 rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-md md:h-52 md:w-52" />
            <div className="absolute bottom-[12%] right-[4%] h-40 w-40 rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-md md:h-56 md:w-56" />
            <div className="absolute left-[8%] top-[54%] h-px w-[58%] rotate-[16deg] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute left-[18%] top-[44%] h-px w-[42%] rotate-[7deg] bg-gradient-to-r from-transparent via-brand-300/30 to-transparent" />
            <div className="absolute left-[56%] top-[26%] rounded-xl border border-white/[0.08] bg-canvas/65 px-4 py-3 backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.22em] text-subtle">retained architecture</p>
              <p className="mt-1 text-sm text-brand-300">SKU specification</p>
            </div>

            <div className="absolute inset-x-5 bottom-5 grid gap-3 md:grid-cols-2">
              <div className="rounded-[1.25rem] border border-white/[0.08] bg-canvas/78 px-4 py-4 backdrop-blur-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brand-400">Founding thesis</p>
                <p className="mt-3 font-display text-[1.35rem] leading-tight text-parchment">{thesis.structural}</p>
              </div>
              <div className="rounded-[1.25rem] border border-white/[0.08] bg-canvas/78 px-4 py-4 backdrop-blur-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brand-400">Commercial answer</p>
                <p className="mt-3 text-sm leading-7 text-parchment/90">{thesis.finalAnswer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative grid gap-px border-t border-white/[0.06] bg-white/[0.04] md:grid-cols-2 xl:grid-cols-4">
        {SIGNALS.map((signal) => (
          <div key={signal} className="flex items-center gap-3 bg-canvas/24 px-5 py-4 text-sm text-subtle">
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
