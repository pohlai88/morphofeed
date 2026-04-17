import { heritageBridgeSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function HeritageBridgeSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="heritage-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {heritageBridgeSection.eyebrow}
          </p>
          <h2
            id="heritage-title"
            className="font-display text-3xl font-semibold text-parchment md:text-4xl"
          >
            {heritageBridgeSection.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">
            {heritageBridgeSection.intro}
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/[0.08] bg-surface/40 p-6 shadow-panel md:p-8">
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-brand-400">
              {heritageBridgeSection.eyebrow}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
              03 perspectives
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[1.5rem] bg-white/[0.06] md:grid-cols-3">
            {heritageBridgeSection.columns.map((col) => (
              <article key={col.title} className="bg-canvas/90 px-5 py-6 md:px-6 md:py-8">
                <h3 className="font-display text-xl text-brand-200">{col.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-subtle">{col.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
