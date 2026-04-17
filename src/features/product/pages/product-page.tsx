import { Link, Navigate, useParams } from "react-router-dom";
import { collaborationSection, productFamilyDetails } from "@/content/morphofeed";

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const detail = slug ? productFamilyDetails[slug] : undefined;

  if (!slug || !detail) {
    return <Navigate to="/products" replace />;
  }

  return (
    <article>
      <header className="border-b border-white/[0.08] pb-10">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
          Product architecture
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-parchment md:text-5xl">
          {detail.name}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-subtle">{detail.identity}</p>
      </header>

      <div className="mt-12 space-y-14">
        <section aria-labelledby="morph-problem">
          <h2 id="morph-problem" className="font-display text-2xl text-parchment">
            Morphology problem
          </h2>
          <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{detail.morphologyProblem}</p>
        </section>
        <section aria-labelledby="designed-value">
          <h2 id="designed-value" className="font-display text-2xl text-parchment">
            Designed transformed value
          </h2>
          <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{detail.designedValue}</p>
        </section>
        <section aria-labelledby="where-fits">
          <h2 id="where-fits" className="font-display text-2xl text-parchment">
            Where it fits
          </h2>
          <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{detail.whereItFits}</p>
        </section>
        <section aria-labelledby="not-this">
          <h2 id="not-this" className="font-display text-2xl text-parchment">
            What it is not
          </h2>
          <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{detail.whatItIsNot}</p>
        </section>
        <section aria-labelledby="validation">
          <h2 id="validation" className="font-display text-2xl text-parchment">
            Validation discipline
          </h2>
          <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{detail.validation}</p>
        </section>
      </div>

      <footer className="mt-16 border-t border-white/[0.08] pt-10">
        <p className="font-display text-xl text-parchment">{collaborationSection.title}</p>
        <p className="mt-2 max-w-2xl text-subtle">{collaborationSection.intro}</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full border border-brand-500/40 px-5 py-2.5 text-sm font-medium text-brand-200 transition hover:bg-brand-900/30"
        >
          Discuss this family
        </Link>
      </footer>
    </article>
  );
}
