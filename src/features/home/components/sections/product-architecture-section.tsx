import { Link } from "react-router-dom";
import { productArchitectureSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

type FamilyVisual = {
  shell: string;
  orbA: string;
  orbB: string;
  beam: string;
  mist: string;
};

const FAMILY_VISUALS: FamilyVisual[] = [
  {
    shell:
      "bg-[radial-gradient(circle_at_74%_18%,rgba(232,228,220,0.16),transparent_15%),linear-gradient(150deg,rgba(8,10,14,1)_0%,rgba(12,22,38,0.98)_52%,rgba(24,47,82,0.92)_100%)]",
    orbA: "right-[9%] top-[16%] h-36 w-36",
    orbB: "left-[10%] top-[18%] h-24 w-24",
    beam: "left-[18%] top-[46%] w-[54%] rotate-[8deg]",
    mist: "bg-brand-400/10 bottom-[-18%] left-[32%] h-40 w-60",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_24%_18%,rgba(92,107,82,0.16),transparent_16%),linear-gradient(150deg,rgba(8,10,14,1)_0%,rgba(13,20,25,0.98)_54%,rgba(24,50,47,0.9)_100%)]",
    orbA: "right-[8%] bottom-[14%] h-24 w-24",
    orbB: "left-[16%] top-[22%] h-20 w-20",
    beam: "left-[14%] top-[50%] w-[58%] rotate-[10deg]",
    mist: "bg-moss/10 bottom-[-18%] left-[10%] h-32 w-52",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_80%_20%,rgba(232,228,220,0.15),transparent_16%),linear-gradient(155deg,rgba(8,10,14,1)_0%,rgba(15,21,34,0.98)_50%,rgba(27,48,78,0.9)_100%)]",
    orbA: "right-[11%] top-[24%] h-24 w-24",
    orbB: "left-[14%] top-[20%] h-20 w-20",
    beam: "left-[18%] top-[48%] w-[52%] rotate-[8deg]",
    mist: "bg-brand-300/10 bottom-[-16%] left-[26%] h-24 w-44",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_76%_20%,rgba(232,228,220,0.12),transparent_16%),linear-gradient(150deg,rgba(8,10,14,1)_0%,rgba(14,19,29,0.98)_52%,rgba(21,34,56,0.92)_100%)]",
    orbA: "right-[12%] bottom-[12%] h-24 w-24",
    orbB: "left-[14%] top-[18%] h-20 w-20",
    beam: "left-[14%] top-[52%] w-[58%] rotate-[8deg]",
    mist: "bg-brand-500/10 bottom-[-18%] left-[20%] h-28 w-48",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_22%_18%,rgba(184,132,45,0.14),transparent_16%),linear-gradient(150deg,rgba(9,10,12,1)_0%,rgba(20,17,18,0.98)_52%,rgba(54,40,22,0.9)_100%)]",
    orbA: "right-[12%] top-[26%] h-24 w-24",
    orbB: "left-[14%] top-[18%] h-20 w-20",
    beam: "left-[18%] top-[48%] w-[50%] rotate-[8deg]",
    mist: "bg-brand-500/10 bottom-[-18%] left-[22%] h-28 w-48",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_80%_16%,rgba(232,228,220,0.12),transparent_16%),linear-gradient(150deg,rgba(8,10,12,1)_0%,rgba(14,20,20,0.98)_54%,rgba(28,49,44,0.9)_100%)]",
    orbA: "right-[11%] bottom-[14%] h-24 w-24",
    orbB: "left-[16%] top-[20%] h-20 w-20",
    beam: "left-[16%] top-[50%] w-[56%] rotate-[7deg]",
    mist: "bg-moss/10 bottom-[-18%] left-[18%] h-28 w-48",
  },
];

function ProductVisualSurface({ visual }: { visual: FamilyVisual }) {
  return (
    <div className={`absolute inset-0 ${visual.shell}`} aria-hidden>
      <div className={`absolute rounded-full border border-white/65 bg-white/[0.02] ${visual.orbA}`} />
      <div className={`absolute rounded-full border border-white/55 bg-white/[0.015] ${visual.orbB}`} />
      <div className={`absolute h-px bg-gradient-to-r from-transparent via-white/12 to-transparent ${visual.beam}`} />
      <div className={`absolute rounded-full blur-3xl ${visual.mist}`} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_24%,rgba(9,10,12,0.22)_76%,rgba(9,10,12,0.82)_100%)]" />
      <div className="absolute inset-0 bg-grain opacity-25" />
    </div>
  );
}

export function ProductArchitectureSection() {
  return (
    <section className="scroll-mt-24" id="product-architecture" aria-labelledby="architecture-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {productArchitectureSection.eyebrow}
          </p>
          <h2 id="architecture-title" className="font-display text-3xl font-semibold text-parchment md:text-4xl">
            {productArchitectureSection.title}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-subtle lg:text-base">
            {productArchitectureSection.intro}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-surface/55 px-5 py-3 text-sm font-medium text-parchment transition hover:border-brand-600/35 hover:bg-white/[0.05]"
          >
            View full portfolio <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {productArchitectureSection.families.map((family, index) => {
            const visual = FAMILY_VISUALS[index % FAMILY_VISUALS.length]!;
            const featured = index === 0;
            return (
              <Link
                key={family.slug}
                to={`/products/${family.slug}`}
                className={[
                  "group relative isolate overflow-hidden rounded-[2rem] border border-white/[0.08] shadow-panel transition duration-300",
                  "hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_30px_90px_rgba(0,0,0,0.45)]",
                  featured ? "min-h-[21rem] md:col-span-2" : "min-h-[16.5rem]",
                ].join(" ")}
              >
                <ProductVisualSurface visual={visual} />
                <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full border border-white/10 bg-canvas/35 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-parchment/88 backdrop-blur-sm">
                      {family.shortLabel}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-parchment/55">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <div className={featured ? "max-w-[26rem]" : "max-w-[18rem]"}>
                    <h3
                      className={[
                        "font-display tracking-tight text-parchment transition duration-300 group-hover:translate-y-[-2px] text-balance",
                        featured ? "text-[2.4rem] leading-[0.94] md:text-[2.9rem]" : "text-[1.75rem] leading-[0.96] md:text-[2rem]",
                      ].join(" ")}
                    >
                      {family.name}
                    </h3>
                    <p
                      className={[
                        "text-parchment/84",
                        featured ? "mt-4 max-w-[24rem] text-[0.95rem] leading-7" : "mt-3 max-w-[17rem] text-sm leading-6",
                      ].join(" ")}
                    >
                      {family.discipline}
                    </p>
                    <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-300 transition duration-300 group-hover:text-brand-200">
                      Explore family <span aria-hidden>→</span>
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
