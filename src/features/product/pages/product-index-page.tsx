import { Link } from "react-router-dom";
import { productArchitectureSection } from "@/content/morphofeed";

export function ProductIndexPage() {
  return (
    <div>
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
          {productArchitectureSection.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-parchment md:text-5xl">
          Portfolio families
        </h1>
        <p className="mt-4 text-subtle leading-relaxed">{productArchitectureSection.intro}</p>
      </header>
      <ul className="mt-12 space-y-4">
        {productArchitectureSection.families.map((f) => (
          <li
            key={f.slug}
            className="rounded-2xl border border-white/[0.08] bg-surface/40 px-5 py-4 transition hover:border-brand-700/30"
          >
            <Link to={`/products/${f.slug}`} className="group block">
              <span className="font-display text-xl text-brand-200 group-hover:text-parchment">
                {f.name}
              </span>
              <p className="mt-2 text-sm text-subtle">{f.discipline}</p>
              <span className="mt-3 inline-block text-sm text-brand-400 group-hover:underline">
                Technical page →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
