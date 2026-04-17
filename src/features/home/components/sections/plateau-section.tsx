import { plateauSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

export function PlateauSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="plateau-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {plateauSection.eyebrow}
          </p>
          <h2
            id="plateau-title"
            className="font-display text-3xl font-semibold text-parchment md:text-4xl"
          >
            {plateauSection.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">{plateauSection.intro}</p>
        </div>
        <div className="rounded-[2rem] border border-white/[0.08] bg-surface/35 p-1 shadow-panel">
          <ol className="grid gap-px overflow-hidden rounded-[calc(2rem-1px)] bg-white/[0.06] sm:grid-cols-2">
            {plateauSection.points.map((item, i) => (
              <li
                key={item.label}
                className={[
                  "flex flex-col gap-3 bg-canvas/90 px-5 py-6 md:px-6",
                  i === 0 ? "sm:col-span-2" : "",
                ].join(" ")}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-700/50 bg-brand-900/20 font-display text-base font-semibold text-brand-300">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl text-parchment">{item.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-subtle">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
