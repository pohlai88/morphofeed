import { heritageBridgeSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

const JOURNEY_STEPS = [
  {
    number: "01",
    title: "Heritage",
    text: "Millennia of controlled transformation.",
  },
  {
    number: "02",
    title: "Science",
    text: "Measured, characterized, reproducible.",
  },
  {
    number: "03",
    title: "Precision",
    text: "Engineered for modern nutrition.",
  },
] as const;

function JourneyVisual({ index }: { index: number }) {
  const surfaces = [
    "bg-[radial-gradient(circle_at_72%_20%,rgba(201,166,104,0.16),transparent_18%),linear-gradient(160deg,rgba(11,11,13,1)_0%,rgba(28,22,16,0.96)_55%,rgba(68,52,28,0.9)_100%)]",
    "bg-[radial-gradient(circle_at_28%_18%,rgba(232,230,227,0.14),transparent_18%),linear-gradient(160deg,rgba(9,10,13,1)_0%,rgba(18,28,42,0.96)_52%,rgba(29,64,96,0.9)_100%)]",
    "bg-[radial-gradient(circle_at_82%_22%,rgba(201,166,104,0.16),transparent_18%),linear-gradient(160deg,rgba(9,10,12,1)_0%,rgba(16,24,23,0.96)_48%,rgba(31,52,48,0.9)_100%)]",
  ] as const;

  return (
    <div className={`relative min-h-[14rem] overflow-hidden rounded-[1.6rem] border border-white/[0.08] ${surfaces[index]} shadow-panel`}>
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-25" aria-hidden />
      <div className="pointer-events-none absolute left-[12%] top-[18%] h-24 w-24 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl" aria-hidden />
      <div className="pointer-events-none absolute bottom-[14%] right-[12%] h-36 w-36 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl" aria-hidden />
      <div className="pointer-events-none absolute left-[18%] top-[48%] h-px w-[54%] rotate-[11deg] bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden />
    </div>
  );
}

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
            className="font-display text-3xl font-semibold leading-[1.04] text-parchment md:text-4xl lg:text-[3.7rem]"
          >
            {heritageBridgeSection.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">
            {heritageBridgeSection.intro}
          </p>
        </div>

        <div className="space-y-5">
          {JOURNEY_STEPS.map((step, index) => (
            <article
              key={step.title}
              className="grid gap-5 rounded-[2rem] border border-white/[0.08] bg-surface/35 p-5 shadow-panel md:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] md:p-6"
            >
              <JourneyVisual index={index} />
              <div className="flex flex-col justify-center">
                <p className="font-display text-6xl leading-none text-brand-500/25">{step.number}</p>
                <h3 className="mt-3 font-display text-3xl text-parchment">{step.title}</h3>
                <div className="mt-4 h-px w-16 bg-brand-500/55" aria-hidden />
                <p className="mt-4 text-base leading-relaxed text-subtle">{step.text}</p>
              </div>
            </article>
          ))}

          <div className="grid gap-px overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.06] shadow-panel md:grid-cols-3">
            {heritageBridgeSection.columns.map((col) => (
              <article key={col.title} className="bg-canvas/90 px-5 py-6 md:px-6 md:py-7">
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
