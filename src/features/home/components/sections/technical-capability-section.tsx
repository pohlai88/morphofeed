import { technicalCapabilitySection } from "@/content/morphofeed";

export function TechnicalCapabilitySection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="tech-title">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
        {technicalCapabilitySection.eyebrow}
      </p>
      <h2
        id="tech-title"
        className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl"
      >
        {technicalCapabilitySection.title}
      </h2>
      <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{technicalCapabilitySection.intro}</p>
      <div className="mt-10 flex flex-wrap gap-3 border-y border-white/[0.08] py-8">
        {technicalCapabilitySection.capabilities.map((cap, i) => (
          <div
            key={cap.title}
            className="flex min-w-[200px] flex-1 flex-col border-l border-brand-700/30 pl-4 first:border-l-0 first:pl-0 md:min-w-[240px]"
          >
            <span className="font-mono text-[11px] text-brand-500/90">
              {(i + 1).toString().padStart(2, "0")}
            </span>
            <h3 className="mt-1 font-display text-lg text-parchment">{cap.title}</h3>
            <p className="mt-2 text-sm text-subtle leading-relaxed">{cap.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
