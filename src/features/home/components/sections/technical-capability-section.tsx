import { technicalCapabilitySection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function TechnicalCapabilitySection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="tech-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {technicalCapabilitySection.eyebrow}
          </p>
          <h2
            id="tech-title"
            className="font-display text-3xl font-semibold text-parchment md:text-4xl"
          >
            {technicalCapabilitySection.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">
            {technicalCapabilitySection.intro}
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/[0.08] bg-surface/40 p-6 shadow-panel md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            {technicalCapabilitySection.capabilities.map((cap, i) => (
              <article
                key={cap.title}
                className="rounded-[1.5rem] border border-white/[0.08] bg-canvas/85 px-5 py-5"
              >
                <span className="font-mono text-[11px] text-brand-500/90">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-2xl text-parchment">{cap.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-subtle">{cap.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
