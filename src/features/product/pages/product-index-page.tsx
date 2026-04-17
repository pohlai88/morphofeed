import { Link } from "react-router-dom"

import { collaborationSection, productArchitectureSection } from "@/content/morphofeed"

const PORTFOLIO_SIGNALS = [
  "Structured platform",
  "Science-backed",
  "Commercially deployable",
] as const

export function ProductIndexPage() {
  return (
    <div className="animate-hero-in">
      <header className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-surface/35 shadow-panel">
        <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-90" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.45]" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-[-10%] hidden w-[48%] bg-[radial-gradient(circle_at_center,rgba(184,132,45,0.12),transparent_62%)] lg:block" aria-hidden />

        <div className="relative px-6 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {productArchitectureSection.eyebrow}
          </p>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold tracking-tight text-parchment md:text-5xl lg:text-[3.4rem]">
            Intervention families designed as a coherent product architecture
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-subtle md:text-lg">
            {productArchitectureSection.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {PORTFOLIO_SIGNALS.map((signal) => (
              <span
                key={signal}
                className="rounded-full border border-white/10 bg-canvas/40 px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-brand-300"
              >
                {signal}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/documented-science"
              className="inline-flex items-center justify-center rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-canvas shadow-[0_8px_32px_rgba(184,132,45,0.25)] transition hover:bg-brand-400 hover:shadow-[0_12px_40px_rgba(184,132,45,0.35)]"
            >
              View documented science
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-parchment/90 transition hover:border-brand-500/40 hover:bg-white/[0.04]"
            >
              Return to overview
            </Link>
          </div>
        </div>
      </header>

      <section className="mt-14 md:mt-16">
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-subtle/90">
              Portfolio overview
            </p>
            <h2 className="mt-2 font-display text-2xl tracking-tight text-parchment md:text-3xl">
              Choose a family to explore
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-subtle md:text-right md:text-base">
            Each family represents a distinct intervention discipline within the MorphoFeed system, designed to be understood quickly and explored deeply.
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {productArchitectureSection.families.map((family, index) => (
            <li
              key={family.slug}
              className="group relative overflow-hidden rounded-[1.65rem] border border-white/[0.08] bg-gradient-to-br from-surface/90 via-surface/55 to-canvas/35 p-6 shadow-panel transition duration-300 hover:-translate-y-1 hover:border-brand-700/35 hover:shadow-[0_18px_60px_rgba(0,0,0,0.28)] md:p-7"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
                aria-hidden
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-500/[0.08] via-transparent to-transparent" />
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-400/10 blur-3xl" />
              </div>

              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-brand-400">
                    Family {String(index + 1).padStart(2, "0")}
                  </p>
                  <span className="rounded-full border border-white/[0.08] bg-canvas/35 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-subtle">
                    Product architecture
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1.8rem] font-medium leading-tight tracking-tight text-brand-200 transition group-hover:text-parchment">
                  {family.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-subtle md:text-[0.95rem]">
                  {family.discipline}
                </p>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-brand-500/30 via-white/[0.08] to-transparent" aria-hidden />

                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-brand-400 transition group-hover:text-brand-300 group-hover:underline">
                    Explore family →
                  </span>
                  <span className="text-[0.7rem] uppercase tracking-[0.18em] text-subtle/80">
                    Technical profile
                  </span>
                </div>

                <Link
                  to={`/products/${family.slug}`}
                  className="absolute inset-0"
                  aria-label={`Explore ${family.name}`}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 md:mt-16">
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[1.6rem] border border-white/[0.08] bg-gradient-to-br from-surface/85 via-surface/55 to-canvas/35 p-7 shadow-panel md:p-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-brand-400">
              How to read this portfolio
            </p>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-parchment md:text-[2rem]">
              Architecture first. Mechanism second. Proof always available.
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-subtle">
              Start with the family that best matches your intervention need. Move from portfolio architecture into the detailed product chamber, then continue into documented science where deeper mechanism and support materials are structured for review.
            </p>
          </div>

          <div className="rounded-[1.6rem] border border-brand-500/18 bg-gradient-to-br from-brand-900/30 via-surface/70 to-canvas/40 p-7 shadow-panel md:p-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-brand-300/90">
              Scientific route
            </p>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-parchment">
              Need the mechanism view first?
            </h2>
            <p className="mt-4 leading-relaxed text-subtle">
              Review the documented-science layer if your audience needs mechanism framing, reference context, or a more explicit proof path before entering the family detail pages.
            </p>
            <Link
              to="/documented-science"
              className="mt-6 inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-parchment/90 transition hover:border-brand-500/40 hover:bg-white/[0.04]"
            >
              Open documented science
            </Link>
          </div>
        </div>
      </section>

      <aside className="mt-16 md:mt-20">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-500/25 bg-gradient-to-br from-brand-900/50 via-surface/80 to-canvas p-8 shadow-glow md:p-11">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl"
            aria-hidden
          />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-300/90">
              Next step
            </p>
            <p className="mt-3 font-display text-2xl text-parchment md:text-3xl">
              {collaborationSection.title}
            </p>
            <p className="mt-4 max-w-2xl text-subtle leading-relaxed">
              {collaborationSection.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-canvas shadow-[0_8px_32px_rgba(184,132,45,0.25)] transition hover:bg-brand-400 hover:shadow-[0_12px_40px_rgba(184,132,45,0.35)]"
              >
                Discuss this portfolio
              </Link>
              <Link
                to="/documented-science"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-parchment/90 transition hover:border-brand-500/40 hover:bg-white/[0.04]"
              >
                Review scientific support
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
