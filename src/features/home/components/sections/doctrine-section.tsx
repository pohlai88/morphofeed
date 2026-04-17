import { doctrineSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function DoctrineSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="doctrine-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {doctrineSection.eyebrow}
          </p>
          <h2
            id="doctrine-title"
            className="font-display text-3xl font-semibold text-parchment md:text-4xl"
          >
            {doctrineSection.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">{doctrineSection.intro}</p>
        </div>
        <div className="rounded-[2rem] border border-white/[0.08] bg-surface/40 p-6 shadow-panel md:p-8">
          <ol className="grid gap-4">
            {doctrineSection.steps.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-[1.5rem] border border-white/[0.08] bg-canvas/85 px-5 py-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-700/40 bg-brand-900/20 text-sm font-semibold text-brand-300">
                  {i + 1}
                </span>
                <p className="pt-1 font-display text-xl leading-tight text-parchment">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
