import { Link } from "react-router-dom";
import { productArchitectureSection } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";

type FamilyVisual = {
  card: string;
  surface: string;
  plate: string;
  plate2: string;
  beam: string;
  mist: string;
};

const FAMILY_VISUALS: FamilyVisual[] = [
  {
    card: "xl:col-span-2 xl:row-span-2 min-h-[27rem]",
    surface:
      "bg-[radial-gradient(circle_at_72%_20%,rgba(232,228,220,0.16),transparent_18%),radial-gradient(circle_at_62%_32%,rgba(201,166,104,0.18),transparent_24%),linear-gradient(150deg,rgba(10,13,18,1)_8%,rgba(17,25,37,0.96)_48%,rgba(31,55,76,0.92)_100%)]",
    plate: "left-[12%] top-[18%] h-40 w-40",
    plate2: "right-[14%] bottom-[16%] h-56 w-56",
    beam: "left-[22%] top-[48%] h-px w-[48%] rotate-[11deg]",
    mist: "bottom-[-12%] left-[26%] h-52 w-72 bg-brand-500/14",
  },
  {
    card: "min-h-[20rem]",
    surface:
      "bg-[radial-gradient(circle_at_18%_18%,rgba(92,107,82,0.22),transparent_18%),radial-gradient(circle_at_78%_32%,rgba(232,228,220,0.1),transparent_18%),linear-gradient(160deg,rgba(10,12,15,1)_0%,rgba(19,30,35,0.98)_52%,rgba(40,74,68,0.94)_100%)]",
    plate: "left-[18%] top-[30%] h-32 w-32",
    plate2: "right-[10%] bottom-[14%] h-44 w-44",
    beam: "left-[10%] top-[38%] h-px w-[70%] rotate-[18deg]",
    mist: "bottom-[-18%] right-[8%] h-36 w-56 bg-white/10",
  },
  {
    card: "min-h-[20rem]",
    surface:
      "bg-[radial-gradient(circle_at_78%_18%,rgba(232,228,220,0.14),transparent_16%),radial-gradient(circle_at_36%_74%,rgba(196,92,38,0.16),transparent_20%),linear-gradient(155deg,rgba(11,13,17,1)_0%,rgba(18,28,42,0.96)_54%,rgba(23,56,86,0.9)_100%)]",
    plate: "left-[14%] top-[22%] h-36 w-36",
    plate2: "right-[16%] bottom-[20%] h-36 w-36",
    beam: "left-[18%] top-[46%] h-[2px] w-[58%] -rotate-[8deg]",
    mist: "bottom-[-20%] left-[4%] h-40 w-64 bg-brand-400/14",
  },
  {
    card: "min-h-[18rem]",
    surface:
      "bg-[radial-gradient(circle_at_70%_18%,rgba(232,228,220,0.14),transparent_16%),radial-gradient(circle_at_26%_72%,rgba(92,107,82,0.14),transparent_20%),linear-gradient(155deg,rgba(8,10,13,1)_0%,rgba(17,22,31,0.98)_50%,rgba(26,42,58,0.94)_100%)]",
    plate: "left-[16%] top-[26%] h-28 w-28",
    plate2: "right-[18%] bottom-[14%] h-32 w-32",
    beam: "left-[14%] top-[44%] h-px w-[65%] rotate-[14deg]",
    mist: "bottom-[-22%] left-[12%] h-32 w-52 bg-moss/12",
  },
  {
    card: "min-h-[18rem]",
    surface:
      "bg-[radial-gradient(circle_at_28%_16%,rgba(184,132,45,0.18),transparent_18%),radial-gradient(circle_at_80%_82%,rgba(232,228,220,0.08),transparent_18%),linear-gradient(150deg,rgba(12,13,15,1)_0%,rgba(25,20,22,0.96)_44%,rgba(60,48,24,0.88)_100%)]",
    plate: "left-[14%] top-[34%] h-24 w-24",
    plate2: "right-[12%] bottom-[16%] h-36 w-36",
    beam: "left-[18%] top-[40%] h-px w-[52%] -rotate-[12deg]",
    mist: "bottom-[-16%] right-[10%] h-32 w-52 bg-brand-500/14",
  },
  {
    card: "min-h-[18rem]",
    surface:
      "bg-[radial-gradient(circle_at_82%_14%,rgba(232,228,220,0.14),transparent_16%),radial-gradient(circle_at_24%_72%,rgba(92,107,82,0.16),transparent_20%),linear-gradient(145deg,rgba(9,10,12,1)_0%,rgba(16,24,23,0.96)_48%,rgba(31,52,48,0.9)_100%)]",
    plate: "left-[16%] top-[22%] h-32 w-32",
    plate2: "right-[14%] bottom-[12%] h-28 w-28",
    beam: "left-[14%] top-[48%] h-px w-[64%] rotate-[7deg]",
    mist: "bottom-[-14%] left-[18%] h-28 w-56 bg-white/10",
  },
];

function ProductVisualSurface({ visual }: { visual: FamilyVisual }) {
  return (
    <div className={`absolute inset-0 ${visual.surface}`} aria-hidden>
      <div className={`absolute rounded-full border border-white/15 bg-white/[0.08] backdrop-blur-xl ${visual.plate}`} />
      <div className={`absolute rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl ${visual.plate2}`} />
      <div className={`absolute bg-gradient-to-r from-transparent via-white/22 to-transparent ${visual.beam}`} />
      <div className={`absolute rounded-full blur-3xl ${visual.mist}`} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_22%,rgba(9,10,12,0.16)_72%,rgba(9,10,12,0.8)_100%)]" />
      <div className="absolute inset-0 bg-grain opacity-30" />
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
          <h2
            id="architecture-title"
            className="font-display text-3xl font-semibold leading-[1.04] text-parchment md:text-4xl lg:text-[3.7rem]"
          >
            {productArchitectureSection.title}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-subtle lg:text-base">
            {productArchitectureSection.intro}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-surface/55 px-5 py-3 text-sm font-medium text-parchment transition hover:border-brand-600/35 hover:bg-white/[0.05]"
          >
            View full portfolio
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:auto-rows-[12rem]">
          {productArchitectureSection.families.map((family, index) => {
            const visual = FAMILY_VISUALS[index % FAMILY_VISUALS.length]!;

            return (
              <Link
                key={family.slug}
                to={`/products/${family.slug}`}
                className={`group relative isolate overflow-hidden rounded-[2rem] border border-white/[0.08] shadow-panel transition duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_30px_90px_rgba(0,0,0,0.45)] ${visual.card}`}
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

                  <div className="max-w-[18rem]">
                    <h3 className="font-display text-[1.8rem] leading-[0.98] tracking-tight text-parchment transition duration-300 group-hover:translate-y-[-2px] md:text-[2.2rem]">
                      {family.name}
                    </h3>
                    <p className="mt-3 max-w-[17rem] text-sm leading-relaxed text-parchment/72">
                      {family.discipline}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-300 transition duration-300 group-hover:text-brand-200">
                      Explore family
                      <span aria-hidden>→</span>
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
