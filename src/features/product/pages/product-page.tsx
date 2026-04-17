import { Link, Navigate, useParams } from "react-router-dom";
import { MorphologyField } from "@/components/visuals/morphology-field";
import { collaborationSection, productFamilyDetails } from "@/content/morphofeed";

type DetailField =
  | "morphologyProblem"
  | "designedValue"
  | "whereItFits"
  | "whatItIsNot"
  | "validation";

const SECTIONS: readonly { id: string; label: string; field: DetailField }[] = [
  { id: "morph-problem", label: "Morphology problem", field: "morphologyProblem" },
  { id: "designed-value", label: "Designed value", field: "designedValue" },
  { id: "where-fits", label: "Where it fits", field: "whereItFits" },
  { id: "not-this", label: "What it is not", field: "whatItIsNot" },
  { id: "validation", label: "Validation", field: "validation" },
] as const;

const ACCENT_BAR = [
  "border-l-brand-400/70 shadow-[inset_0_0_0_1px_rgba(184,132,45,0.08)]",
  "border-l-ember/80 shadow-[inset_0_0_0_1px_rgba(196,92,38,0.08)]",
  "border-l-moss/90 shadow-[inset_0_0_0_1px_rgba(92,107,82,0.12)]",
  "border-l-brand-300/50 shadow-[inset_0_0_0_1px_rgba(213,180,125,0.08)]",
  "border-l-brand-500/60 shadow-[inset_0_0_0_1px_rgba(184,132,45,0.1)]",
] as const;

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const detail = slug ? productFamilyDetails[slug] : undefined;

  if (!slug || !detail) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="animate-hero-in">
      {/* Hero — editorial + visual, not a Word title block */}
      <header className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-surface/35 shadow-panel">
        <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-90" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.45]" aria-hidden />
        <div className="relative grid gap-0 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <div className="flex flex-col justify-center px-6 py-12 md:px-10 md:py-16 lg:py-20">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-brand-400">
              <Link
                to="/products"
                className="rounded-full border border-white/[0.08] bg-canvas/40 px-3 py-1 text-[0.7rem] tracking-[0.18em] text-subtle transition hover:border-brand-700/40 hover:text-brand-200"
              >
                ← Families
              </Link>
              <span className="text-white/[0.2]" aria-hidden>
                /
              </span>
              <span>Product architecture</span>
            </div>
            <h1 className="mt-6 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-parchment md:text-5xl lg:text-[3rem]">
              {detail.name}
            </h1>
            <p className="mt-8 max-w-xl border-l-2 border-brand-600/55 pl-6 font-display text-lg italic leading-snug text-parchment/95 md:text-xl">
              {detail.identity}
            </p>
          </div>
          <div className="relative min-h-[220px] border-t border-white/[0.06] bg-canvas/50 lg:min-h-0 lg:border-l lg:border-t-0">
            <MorphologyField className="h-full min-h-[220px] w-full object-cover opacity-[0.92] lg:absolute lg:inset-0 lg:min-h-full" />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-canvas/50 via-canvas/10 to-transparent lg:from-canvas/30"
              aria-hidden
            />
          </div>
        </div>
      </header>

      <div className="mt-14 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-16">
        {/* In-page navigation — web-native, scannable */}
        <nav className="mb-10 lg:mb-0" aria-label="On this page">
          <p className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-subtle/90 lg:block">
            Contents
          </p>
          <ul className="mt-0 flex gap-2 overflow-x-auto pb-1 lg:mt-5 lg:flex-col lg:overflow-visible lg:pb-0">
            {SECTIONS.map((s) => (
              <li key={s.id} className="shrink-0 lg:shrink">
                <a
                  href={`#${s.id}`}
                  className="block rounded-full border border-white/[0.07] bg-raised/30 px-4 py-2 text-xs text-subtle transition hover:border-brand-700/35 hover:text-brand-200 lg:rounded-xl lg:border-transparent lg:bg-transparent lg:px-3 lg:py-2.5 lg:text-sm lg:hover:bg-white/[0.04]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sections — cards with depth, not flat paragraphs */}
        <div className="min-w-0 space-y-8 md:space-y-10">
          {SECTIONS.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-heading`}
              className={`relative scroll-mt-28 overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-surface/90 via-surface/50 to-canvas/30 p-7 md:p-9 ${ACCENT_BAR[i % ACCENT_BAR.length]} border-l-4 pl-8 shadow-panel`}
            >
              <p
                className="pointer-events-none absolute right-5 top-4 font-display text-6xl font-light tabular-nums leading-none text-white/[0.05] select-none md:right-8 md:text-7xl"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2
                id={`${s.id}-heading`}
                className="relative max-w-xl pr-16 font-display text-2xl font-medium tracking-tight text-parchment md:text-[1.65rem] lg:pr-24"
              >
                {s.label}
              </h2>
              <p className="relative mt-6 max-w-3xl text-[1.05rem] leading-[1.75] text-subtle md:text-lg md:leading-[1.8]">
                {detail[s.field]}
              </p>
            </section>
          ))}
        </div>
      </div>

      {/* CTA — intentional focal panel */}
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
                Discuss this family
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-parchment/90 transition hover:border-brand-500/40 hover:bg-white/[0.04]"
              >
                All families
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
