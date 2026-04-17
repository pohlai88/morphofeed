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
      className="relative overflow-hidden rounded-[2.75rem] border border-white/[0.08] bg-[#0a0a0c] shadow-panel"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_20%,rgba(201,166,104,0.14),transparent_24%),radial-gradient(circle_at_78%_18%,rgba(58,95,150,0.22),transparent_24%),linear-gradient(180deg,rgba(10,10,12,0.92)_0%,rgba(10,10,12,0.72)_100%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-40" aria-hidden />

      <div className="relative grid gap-10 px-6 py-8 md:px-8 md:py-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-stretch lg:px-10 lg:py-10">
        <div className="flex flex-col justify-center lg:max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-brand-400">MorphoFeed</p>
          <h1
            id="hero-heading"
            className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-parchment md:text-5xl lg:text-[4.2rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-subtle md:text-lg">{hero.subheadline}</p>
          <p className="mt-8 max-w-xl border-l border-brand-500/40 pl-5 font-display text-lg italic leading-relaxed text-brand-200/95 md:text-[1.35rem]">
            {thesis.structural}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-canvas shadow-[0_12px_36px_rgba(184,132,45,0.28)] transition hover:bg-brand-400"
            >
              Explore product lines
            </Link>
            <Link
              to="/documented-science"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.02] px-6 py-3 text-sm font-medium text-parchment transition hover:bg-white/[0.05]"
            >
              View documented science
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.2rem] border border-white/[0.08] bg-canvas/80 shadow-panel">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_18%,rgba(201,166,104,0.18),transparent_16%),radial-gradient(circle_at_52%_36%,rgba(232,230,227,0.12),transparent_18%),linear-gradient(180deg,rgba(10,10,12,0.08),rgba(10,10,12,0.56))]" aria-hidden />
          <MorphologyField className="aspect-[9/6] h-auto w-full object-cover opacity-[0.92]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/15 to-transparent" aria-hidden />

          <div className="pointer-events-none absolute left-[10%] top-[18%] h-36 w-36 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl" aria-hidden />
          <div className="pointer-events-none absolute bottom-[14%] right-[10%] h-52 w-52 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl" aria-hidden />
          <div className="pointer-events-none absolute left-[18%] top-[46%] h-px w-[52%] rotate-[9deg] bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden />

          <div className="absolute inset-x-5 bottom-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-[1.3rem] border border-white/[0.08] bg-canvas/80 px-4 py-4 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brand-400">Founding thesis</p>
              <p className="mt-2 font-display text-lg leading-tight text-parchment">{thesis.structural}</p>
            </div>
            <div className="rounded-[1.3rem] border border-white/[0.08] bg-canvas/80 px-4 py-4 backdrop-blur-sm">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brand-400">Commercial answer</p>
              <p className="mt-2 text-sm leading-relaxed text-parchment/85">{thesis.finalAnswer}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.08] bg-[#121216]/90 px-6 py-4 md:px-8 lg:px-10">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {SIGNALS.map((signal) => (
            <div key={signal} className="flex items-center gap-3 text-sm text-parchment/85">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-600/25 bg-brand-900/20 text-brand-300">
                •
              </span>
              <span>{signal}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
