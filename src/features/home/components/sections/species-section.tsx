import { speciesMatrixSection, speciesTargetingVisuals } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function SpeciesSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="species-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-brand-500/55" />
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
              {speciesMatrixSection.eyebrow}
            </p>
          </div>

          <h2
            id="species-title"
            className="max-w-[9ch] font-display text-[2.8rem] font-semibold leading-[0.94] tracking-tight text-parchment md:text-[4rem]"
          >
            Precision by <span className="italic text-brand-300">Life Stage</span>
          </h2>

          <p className="max-w-xl text-sm leading-8 text-subtle lg:text-base">
            Species-specific formulations optimized for digestive capability, nutritional
            requirements, and production objectives.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {speciesTargetingVisuals.map((shot, index) => (
            <article
              key={`${shot.src}-${index}`}
              className="group relative overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-canvas/90 shadow-panel"
            >
              <div className="relative aspect-[0.92/1.18] overflow-hidden">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,12,0.06)_0%,rgba(10,10,12,0.08)_42%,rgba(10,10,12,0.34)_100%)]" />
                <div className="absolute inset-0 bg-grain opacity-15" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
