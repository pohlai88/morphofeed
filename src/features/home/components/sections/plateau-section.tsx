import { plateauSection } from "@/content/morphofeed";

export function PlateauSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="plateau-title">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
        {plateauSection.eyebrow}
      </p>
      <h2
        id="plateau-title"
        className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl"
      >
        {plateauSection.title}
      </h2>
      <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{plateauSection.intro}</p>
      <ol className="mt-10 space-y-0 border border-white/[0.08] rounded-2xl overflow-hidden divide-y divide-white/[0.06] bg-surface/30">
        {plateauSection.points.map((item, i) => (
          <li key={item.label} className="flex flex-col gap-2 px-5 py-5 md:flex-row md:items-start md:gap-8 md:py-6">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-brand-700/50 font-display text-sm font-semibold text-brand-300">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-parchment">{item.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-subtle">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
