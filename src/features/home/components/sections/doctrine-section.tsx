import { doctrineSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function DoctrineSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="doctrine-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-brand-500/55" />
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
              {doctrineSection.eyebrow}
            </p>
          </div>

          <h2
            id="doctrine-title"
            className="max-w-[10ch] font-display text-[2.8rem] font-semibold leading-[0.94] tracking-tight text-parchment md:text-[4rem]"
          >
            {doctrineSection.title}
          </h2>

          <p className="max-w-xl text-sm leading-8 text-subtle lg:text-base">
            {doctrineSection.intro}
          </p>
        </div>

        <div className="rounded-[2.25rem] border border-white/[0.08] bg-surface/30 p-4 shadow-panel md:p-5">
          <ol className="grid gap-4">
            {doctrineSection.steps.map((step, i) => (
              <li
                key={step}
                className="group relative overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-canvas/88 px-5 py-5 transition duration-300 hover:border-white/[0.12] md:px-6 md:py-6"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,rgba(184,132,45,0.08),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.01),transparent_30%,rgba(9,10,12,0.18)_100%)]" />
                <div className="pointer-events-none absolute inset-0 bg-grain opacity-20" />

                <div className="relative flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-500/28 bg-canvas/92 font-mono text-[13px] text-brand-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                    {(i + 1).toString()}
                  </span>

                  <p className="pt-1 font-display text-[1.55rem] leading-[1.08] tracking-tight text-parchment md:text-[1.75rem]">
                    {step}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}