import { Link } from "react-router-dom";
import { productArchitectureSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

type FamilyVisual = {
  shell: string;
  orbA: string;
  orbB: string;
  mist: string;
};

const FAMILY_VISUALS: FamilyVisual[] = [
  {
    shell:
      "bg-[radial-gradient(circle_at_72%_20%,rgba(232,228,220,0.12),transparent_14%),linear-gradient(150deg,rgba(8,10,14,1)_0%,rgba(12,22,38,0.98)_52%,rgba(24,47,82,0.9)_100%)]",
    orbA: "right-[10%] top-[18%] h-32 w-32",
    orbB: "left-[12%] top-[16%] h-20 w-20",
    mist: "bg-brand-400/10 bottom-[-16%] left-[28%] h-40 w-60",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_24%_18%,rgba(92,107,82,0.16),transparent_14%),linear-gradient(150deg,rgba(8,10,14,1)_0%,rgba(13,20,25,0.98)_54%,rgba(24,50,47,0.88)_100%)]",
    orbA: "right-[10%] bottom-[14%] h-24 w-24",
    orbB: "left-[14%] top-[20%] h-16 w-16",
    mist: "bg-moss/10 bottom-[-18%] left-[10%] h-32 w-52",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_80%_20%,rgba(232,228,220,0.14),transparent_14%),linear-gradient(155deg,rgba(8,10,14,1)_0%,rgba(15,21,34,0.98)_50%,rgba(27,48,78,0.88)_100%)]",
    orbA: "right-[10%] top-[22%] h-20 w-20",
    orbB: "left-[12%] top-[18%] h-16 w-16",
    mist: "bg-brand-300/10 bottom-[-16%] left-[22%] h-24 w-44",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_76%_20%,rgba(232,228,220,0.1),transparent_14%),linear-gradient(150deg,rgba(8,10,14,1)_0%,rgba(14,19,29,0.98)_52%,rgba(21,34,56,0.9)_100%)]",
    orbA: "right-[12%] bottom-[14%] h-20 w-20",
    orbB: "left-[16%] top-[24%] h-14 w-14",
    mist: "bg-brand-500/10 bottom-[-20%] left-[18%] h-28 w-48",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_22%_18%,rgba(184,132,45,0.14),transparent_14%),linear-gradient(150deg,rgba(9,10,12,1)_0%,rgba(20,17,18,0.98)_52%,rgba(54,40,22,0.88)_100%)]",
    orbA: "right-[10%] top-[28%] h-20 w-20",
    orbB: "left-[14%] top-[18%] h-16 w-16",
    mist: "bg-brand-500/10 bottom-[-18%] left-[20%] h-28 w-48",
  },
  {
    shell:
      "bg-[radial-gradient(circle_at_80%_16%,rgba(232,228,220,0.1),transparent_14%),linear-gradient(150deg,rgba(8,10,12,1)_0%,rgba(14,20,20,0.98)_54%,rgba(28,49,44,0.88)_100%)]",
    orbA: "right-[10%] bottom-[12%] h-20 w-20",
    orbB: "left-[16%] top-[20%] h-14 w-14",
    mist: "bg-moss/10 bottom-[-18%] left-[18%] h-28 w-48",
  },
];

function ProductVisualSurface({ visual }: { visual: FamilyVisual }) {
  return (
    <div className={`absolute inset-0 ${visual.shell}`} aria-hidden>
      <div className={`absolute rounded-full border border-white/16 bg-white/[0.035] backdrop-blur-sm ${visual.orbA}`} />
      <div className={`absolute rounded-full border border-white/14 bg-white/[0.025] backdrop-blur-sm ${visual.orbB}`} />
      <div className="absolute left-[14%] top-[46%] h-px w-[48%] rotate-[8deg] bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className={`absolute rounded-full blur-3xl ${visual.mist}`} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.01),transparent_24%,rgba(9,10,12,0.16)_74%,rgba(9,10,12,0.8)_100%)]" />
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
                  "group relative isolate overflow-hidden rounded-[2rem] border border-white/[0.08] shadow-panel transition duration-300 hover:-translate-y-1 hover:border-white/[0.12] hover:shadow-[0_26px_80px_rgba(0,0,0,0.42)]",
                  featured ? "min-h-[20rem] md:col-span-2" : "min-h-[15.75rem]",
                ].join(" ")}
              >
                <ProductVisualSurface visual={visual} />
                <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full border border-white/10 bg-canvas/30 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-parchment/82 backdrop-blur-sm">
                      {family.shortLabel}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-parchment/45">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>

                  <div className={featured ? "max-w-[30rem]" : "max-w-[20rem]"}>
                    <h3
                      className={[
                        "font-display tracking-tight text-parchment transition duration-300 group-hover:translate-y-[-1px] text-balance",
                        featured ? "text-[2.25rem] leading-[0.95] md:text-[2.7rem]" : "text-[1.85rem] leading-[0.98] md:text-[2.1rem]",
                      ].join(" ")}
                    >
                      {family.name}
                    </h3>
                    <p
                      className={[
                        "mt-4 text-parchment/82",
                        featured ? "max-w-[24rem] text-[0.95rem] leading-7" : "max-w-[18rem] text-sm leading-6",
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
