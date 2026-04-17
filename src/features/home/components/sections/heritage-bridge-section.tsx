import { heritageBridgeSection } from "@/content/morphofeed";

export function HeritageBridgeSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="heritage-title">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
        {heritageBridgeSection.eyebrow}
      </p>
      <h2
        id="heritage-title"
        className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl"
      >
        {heritageBridgeSection.title}
      </h2>
      <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{heritageBridgeSection.intro}</p>
      <div className="mt-10 grid gap-px bg-white/[0.06] md:grid-cols-3">
        {heritageBridgeSection.columns.map((col) => (
          <article key={col.title} className="bg-canvas px-5 py-6 md:px-6 md:py-8">
            <h3 className="font-display text-xl text-brand-200">{col.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-subtle">{col.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
