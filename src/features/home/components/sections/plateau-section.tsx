import { plateauSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

type PlateauTone = {
  shell: string;
  orbA: string;
  orbB: string;
  mist: string;
};

const PLATEAU_TONES: PlateauTone[] = [
  {
    shell:
      "bg-[radial-gradient(circle_at_80%_18%,rgba(184,132,45,0.12),transparent_16%),linear-gradient(155deg,rgba(10,10,12,1)_0%,rgba(18,20,26,0.98)_52%,rgba(44,33,18,0.9)_100%)]",
    orbA: "right-[10%] top-[18%] h-20 w-20",
    orbB: "left-[14%] top-[26%] h-14 w-14",
    mist: "bg-brand-500/10 bottom-[-18%] left-[20%] h-28 w-48",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_22%_18%,rgba(92,107,82,0.14),transparent_16%),linear-gradient(150deg,rgba(8,10,13,1)_0%,rgba(14,19,23,0.98)_52%,rgba(25,46,43,0.9)_100%)]",
    orbA: "right-[12%] bottom-[14%] h-18 w-18",
    orbB: "left-[16%] top-[20%] h-12 w-12",
    mist: "bg-moss/10 bottom-[-16%] left-[18%] h-24 w-44",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_78%_16%,rgba(232,228,220,0.08),transparent_16%),linear-gradient(155deg,rgba(8,10,14,1)_0%,rgba(14,18,28,0.98)_50%,rgba(24,38,62,0.9)_100%)]",
    orbA: "right-[10%] top-[24%] h-18 w-18",
    orbB: "left-[14%] top-[18%] h-12 w-12",
    mist: "bg-brand-300/8 bottom-[-16%] left-[24%] h-24 w-44",
  },
] as const;

function PlateauCardVisual({ tone }: { tone: PlateauTone }) {
  return (
    <div className={`absolute inset-0 ${tone.shell}`} aria-hidden>
      <div
        className={`absolute rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-sm ${tone.orbA}`}
      />
      <div
        className={`absolute rounded-full border border-white/12 bg-white/[0.03] backdrop-blur-sm ${tone.orbB}`}
      />
      <div className="absolute left-[18%] top-[48%] h-px w-[52%] rotate-[9deg] bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className={`absolute rounded-full blur-3xl ${tone.mist}`} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.015),transparent_28%,rgba(9,10,12,0.2)_78%,rgba(9,10,12,0.76)_100%)]" />
      <div className="absolute inset-0 bg-grain opacity-20" />
    </div>
  );
}

export function PlateauSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="plateau-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-brand-500/55" />
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
              {plateauSection.eyebrow}
            </p>
          </div>

          <h2
            id="plateau-title"
            className="max-w-[10ch] font-display text-[2.8rem] font-semibold leading-[0.94] tracking-tight text-parchment md:text-[4rem]"
          >
            {plateauSection.title}
          </h2>

          <p className="max-w-xl text-sm leading-8 text-subtle lg:text-base">
            {plateauSection.intro}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {plateauSection.points.map((item, index) => {
            const tone = PLATEAU_TONES[index % PLATEAU_TONES.length]!;
            const featured = index === 0;

            return (
              <article
                key={item.label}
                className={[
                  "group relative isolate overflow-hidden rounded-[1.8rem] border border-white/[0.08] shadow-panel transition duration-300 hover:-translate-y-1 hover:border-white/[0.12] hover:shadow-[0_24px_72px_rgba(0,0,0,0.4)]",
                  featured ? "min-h-[18rem] md:col-span-2" : "min-h-[15.5rem]",
                ].join(" ")}
              >
                <PlateauCardVisual tone={tone} />

                <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-500/28 bg-canvas/92 font-mono text-[13px] text-brand-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <div className={featured ? "max-w-[34rem]" : "max-w-[20rem]"}>
                    <h3
                      className={[
                        "font-display tracking-tight text-parchment",
                        featured
                          ? "text-[2.25rem] leading-[0.96] md:text-[2.7rem]"
                          : "text-[1.7rem] leading-[1] md:text-[1.95rem]",
                      ].join(" ")}
                    >
                      {item.label}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-parchment/82 md:text-[0.95rem]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}