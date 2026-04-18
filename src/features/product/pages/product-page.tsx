import { Link, Navigate, useParams } from "react-router-dom";
import { PhotoCredit } from "@/components/media/photo-credit";
import { SectionNarrativeVisual } from "@/components/visuals/product-family/section-narrative-visual";
import {
  collaborationSection,
  productFamilyDetails,
  type DetailField,
} from "@/content/morphofeed";
import { FIGURE_SHELL } from "@/design/content-balance";

const SECTIONS: readonly { id: string; label: string; field: DetailField }[] = [
  { id: "morph-problem", label: "Morphology problem", field: "morphologyProblem" },
  { id: "designed-value", label: "Designed value", field: "designedValue" },
  { id: "where-fits", label: "Where it fits", field: "whereItFits" },
  { id: "not-this", label: "What it is not", field: "whatItIsNot" },
  { id: "validation", label: "Validation", field: "validation" },
] as const;

const ACCENT = [
  "border-l-brand-400/70",
  "border-l-ember/80",
  "border-l-moss/90",
  "border-l-brand-300/50",
  "border-l-brand-500/60",
] as const;

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const detail = slug ? productFamilyDetails[slug] : undefined;

  if (!slug || !detail) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="animate-hero-in">
      <header className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-surface/35 shadow-panel">
        <div className="grid gap-0 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] lg:items-stretch">
          <div className={`relative min-h-[14rem] lg:min-h-[22rem] ${FIGURE_SHELL} border-0`}>
            <img
              src={detail.heroImage.src}
              alt={detail.heroImage.alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-canvas/85 via-canvas/25 to-transparent lg:from-canvas/70" />
            <PhotoCredit credit={detail.heroImage.credit} className="absolute bottom-3 left-4 z-10 max-w-[16rem]" />
          </div>

          <div className="flex flex-col justify-center px-6 py-10 md:px-8 md:py-12">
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
            <h1 className="mt-5 font-display text-[2.1rem] font-semibold leading-[1.05] tracking-tight text-parchment md:text-4xl">
              {detail.name}
            </h1>
            <p className="mt-5 text-lg font-medium leading-snug text-parchment/95">{detail.identityLead}</p>
            <details className="mt-6 rounded-2xl border border-white/[0.08] bg-surface/50 p-4 text-sm text-subtle">
              <summary className="cursor-pointer font-medium text-brand-200">Full identity statement</summary>
              <p className="mt-3 leading-relaxed">{detail.identity}</p>
            </details>
          </div>
        </div>
      </header>

      <div className="mt-14 space-y-12 lg:mt-16">
        <nav className="lg:hidden" aria-label="On this page">
          <ul className="flex gap-2 overflow-x-auto pb-1">
            {SECTIONS.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="block rounded-full border border-white/[0.07] bg-raised/30 px-4 py-2 text-xs text-subtle"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-12 md:space-y-14 lg:space-y-16">
          {SECTIONS.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-heading`}
              className={`scroll-mt-28 overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-surface/90 via-surface/50 to-canvas/30 shadow-panel ${ACCENT[i]!} border-l-4`}
            >
              <div className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] lg:items-stretch lg:gap-10">
                <div className="relative min-h-[13rem] bg-canvas/50 p-4 md:p-6">
                  <SectionNarrativeVisual field={s.field} className="max-h-[20rem]" />
                </div>
                <div className="flex flex-col justify-center px-6 py-8 md:px-8 md:py-10 lg:pl-4">
                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle/90"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2
                    id={`${s.id}-heading`}
                    className="mt-2 font-display text-2xl font-medium tracking-tight text-parchment md:text-[1.65rem]"
                  >
                    {s.label}
                  </h2>
                  <p className="mt-4 text-base font-medium leading-relaxed text-parchment/90 md:text-lg">
                    {detail.sectionLeads[s.field]}
                  </p>
                  <details className="mt-5 rounded-xl border border-white/[0.06] bg-canvas/40 p-4 text-sm text-subtle">
                    <summary className="cursor-pointer font-medium text-brand-200">Full narrative</summary>
                    <p className="mt-3 leading-relaxed">{detail[s.field]}</p>
                  </details>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <aside className="mt-16 md:mt-20">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-500/25 bg-gradient-to-br from-brand-900/50 via-surface/80 to-canvas p-8 shadow-glow md:p-11">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl"
            aria-hidden
          />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-300/90">Next step</p>
            <p className="mt-3 font-display text-2xl text-parchment md:text-3xl">{collaborationSection.title}</p>
            <p className="mt-4 max-w-2xl text-subtle leading-relaxed">{collaborationSection.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-canvas shadow-[0_8px_32px_rgba(184,132,45,0.25)] transition hover:bg-brand-400"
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
