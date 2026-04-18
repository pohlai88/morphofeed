import { technicalCapabilitySection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

type CapabilityVisual = {
  shell: string;
  orbA: string;
  orbB: string;
  mist: string;
};

const CAPABILITY_VISUALS: CapabilityVisual[] = [
  {
    shell:
      "bg-[radial-gradient(circle_at_78%_20%,rgba(232,228,220,0.12),transparent_16%),linear-gradient(155deg,rgba(8,10,14,1)_0%,rgba(13,20,31,0.98)_48%,rgba(22,46,78,0.9)_100%)]",
    orbA: "right-[10%] top-[18%] h-24 w-24",
    orbB: "left-[14%] top-[24%] h-16 w-16",
    mist: "bg-brand-400/10 bottom-[-18%] left-[20%] h-28 w-48",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_20%_18%,rgba(92,107,82,0.16),transparent_16%),linear-gradient(150deg,rgba(8,10,13,1)_0%,rgba(14,21,23,0.98)_52%,rgba(24,49,45,0.9)_100%)]",
    orbA: "right-[12%] bottom-[14%] h-20 w-20",
    orbB: "left-[16%] top-[18%] h-14 w-14",
    mist: "bg-moss/10 bottom-[-16%] left-[18%] h-24 w-44",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_78%_18%,rgba(232,228,220,0.12),transparent_16%),linear-gradient(155deg,rgba(8,10,14,1)_0%,rgba(16,20,30,0.98)_50%,rgba(45,33,18,0.9)_100%)]",
    orbA: "right-[10%] top-[24%] h-20 w-20",
    orbB: "left-[14%] top-[20%] h-14 w-14",
    mist: "bg-brand-500/10 bottom-[-18%] left-[24%] h-28 w-44",
  },
] as const;

function CapabilitySurface({ visual }: { visual: CapabilityVisual }) {
  return (
    <div className={`absolute inset-0 ${visual.shell}`} aria-hidden>
      <div
        className={`absolute rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-sm ${visual.orbA}`}
      />
      <div
        className={`absolute rounded-full border border-white/12 bg-white/[0.03] backdrop-blur-sm ${visual.orbB}`}
      />
      <div className="absolute left-[16%] top-[48%] h-px w-[54%] rotate-[8deg] bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className={`absolute rounded-full blur-3xl ${visual.mist}`} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_24%,rgba(9,10,12,0.24)_76%,rgba(9,10,12,0.8)_100%)]" />
      <div className="absolute inset-0 bg-grain opacity-25" />
    </div>
  );
}

export function TechnicalCapabilitySection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="tech-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-brand-500/55" />
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
              {technicalCapabilitySection.eyebrow}
            </p>
          </div>

          <h2
            id="tech-title"
            className="max-w-[11ch] font-display text-[2.8rem] font-semibold leading-[0.94] tracking-tight text-parchment md:text-[4rem]"
          >
            From characterization to <span className="italic text-brand-300">formulation</span>
          </h2>

          <p className="max-w-xl text-sm leading-8 text-subtle lg:text-base">
            {technicalCapabilitySection.intro}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {technicalCapabilitySection.capabilities.map((cap, index) => {
            const visual = CAPABILITY_VISUALS[index % CAPABILITY_VISUALS.length]!;

            return (
              <article
                key={cap.title}
                className="group relative isolate overflow-hidden rounded-[1.8rem] border border-white/[0.08] shadow-panel transition duration-300 hover:-translate-y-1 hover:border-white/[0.12] hover:shadow-[0_24px_72px_rgba(0,0,0,0.4)]"
              >
                <CapabilitySurface visual={visual} />

                <div className="relative flex min-h-[16.5rem] flex-col justify-between p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full border border-white/10 bg-canvas/35 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-parchment/86 backdrop-blur-sm">
                      Capability
                    </span>
                    <span className="font-mono text-[11px] text-brand-300/85">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <div className="max-w-[20rem]">
                    <h3 className="font-display text-[2rem] leading-[0.98] tracking-tight text-parchment md:text-[2.2rem]">
                      {cap.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-parchment/82 md:text-[0.95rem]">
                      {cap.text}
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