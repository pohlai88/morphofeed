import { Link } from "react-router-dom";
import { productArchitectureSection } from "@/content/morphofeed";

export function ProductArchitectureSection() {
  return (
    <section className="scroll-mt-24" id="product-architecture" aria-labelledby="architecture-title">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
        {productArchitectureSection.eyebrow}
      </p>
      <h2
        id="architecture-title"
        className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl"
      >
        {productArchitectureSection.title}
      </h2>
      <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{productArchitectureSection.intro}</p>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-white/[0.08]">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.08] bg-raised/60 text-xs uppercase tracking-wider text-subtle">
              <th className="px-4 py-3 font-medium">Family</th>
              <th className="px-4 py-3 font-medium">Discipline</th>
              <th className="px-4 py-3 w-28 font-medium">Detail</th>
            </tr>
          </thead>
          <tbody>
            {productArchitectureSection.families.map((f) => (
              <tr key={f.slug} className="border-b border-white/[0.05] last:border-0">
                <td className="px-4 py-4 font-display text-base text-brand-200">{f.name}</td>
                <td className="px-4 py-4 text-subtle leading-relaxed">{f.discipline}</td>
                <td className="px-4 py-4">
                  <Link
                    to={`/products/${f.slug}`}
                    className="whitespace-nowrap text-brand-400 underline-offset-4 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
