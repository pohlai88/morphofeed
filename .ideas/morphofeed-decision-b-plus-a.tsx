import { Link } from "react-router-dom"

const SIGNALS = [
  "Mechanism-led",
  "Commercially structured",
  "Science-documented",
  "Built for modern feed systems",
] as const

const PRODUCT_LINES = [
  {
    name: "SignalQuench™",
    label: "QS disruption",
    summary: "Disrupts harmful microbial signaling pressure before coordination becomes harder to manage.",
  },
  {
    name: "ControlPost™",
    label: "Postbiotic control",
    summary: "Postbiotic regulatory support designed for a more stable and controlled functional layer.",
  },
  {
    name: "PathoGuard™",
    label: "Pathogen control",
    summary: "Targets pathogen pressure through a structured intervention architecture.",
  },
  {
    name: "AcidFlux™",
    label: "Acid regulation",
    summary: "Supports acid-mediated environmental pressure where formulation logic requires tighter control.",
  },
  {
    name: "PhagePrime™",
    label: "Phage precision",
    summary: "Precision bacteriophage intervention for targeted biological control strategies.",
  },
  {
    name: "ColoniQ™",
    label: "Colonization logic",
    summary: "Designed to support competitive microbial logic and more resilient ecosystem behavior.",
  },
] as const

const JOURNEY = [
  {
    number: "01",
    title: "Heritage",
    body: "Millennia of controlled transformation, now interpreted through a modern nutritional systems lens.",
  },
  {
    number: "02",
    title: "Science",
    body: "Measured, characterized, and reproducible mechanisms translated into a documented proof architecture.",
  },
  {
    number: "03",
    title: "Precision",
    body: "Engineered for modern nutrition where functional specificity and commercial usability must coexist.",
  },
] as const

const PIPELINE = [
  ["01", "Material Analysis", "Structural characterization"],
  ["02", "Bioprocess Design", "Controlled transformation"],
  ["03", "Selective Fractionation", "Value isolation"],
  ["04", "Specification Control", "Quality assurance"],
  ["05", "Commercial Product", "Market deployment"],
] as const

const SPECIES = ["Poultry", "Swine", "Aquaculture"] as const
const REFERENCES = ["MDPI", "Nature Microbiology", "Frontiers", "PLOS ONE"] as const

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-6">
      <div className="h-px w-24 bg-brand-500/85" />
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.3em] text-brand-400">{children}</p>
    </div>
  )
}

export function MorphoFeedDecisionBPlusA() {
  return (
    <div className="bg-canvas text-parchment">
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-canvas/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 lg:px-8">
          <div>
            <p className="font-display text-[1.65rem] leading-none text-brand-300">MorphoFeed</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-subtle">Traditional → Precision</p>
          </div>

          <nav className="hidden items-center gap-8 text-[0.72rem] uppercase tracking-[0.24em] text-parchment/85 md:flex">
            <a href="#systems" className="transition hover:text-brand-300">Systems</a>
            <a href="#process" className="transition hover:text-brand-300">Process</a>
            <a href="#species" className="transition hover:text-brand-300">Species</a>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full border border-brand-500/60 px-5 py-2 text-brand-300 transition hover:bg-brand-500/10"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_22%,rgba(201,166,104,0.18),transparent_22%),radial-gradient(circle_at_25%_78%,rgba(31,49,91,0.45),transparent_30%)]" />
        <div className="pointer-events-none absolute inset-0 bg-hero-mesh opacity-[0.18]" />

        <div className="mx-auto grid max-w-[1200px] gap-14 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div>
            <SectionEyebrow>Documented Science</SectionEyebrow>
            <h1 className="mt-8 max-w-3xl font-display text-5xl leading-[0.98] tracking-tight text-parchment md:text-6xl xl:text-7xl">
              Precision Nutrition Technologies
            </h1>
            <p className="mt-5 font-display text-[1.6rem] italic leading-tight text-brand-300 md:text-[2rem]">
              Backed by documented science.
            </p>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-subtle">
              A darker, more premium editorial system — but with the commercial clarity of a real product website.
              MorphoFeed turns documented mechanisms into structured intervention platforms for modern feed systems.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-canvas transition hover:bg-brand-400"
              >
                Explore Product Lines
              </Link>
              <Link
                to="/documented-science"
                className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-parchment transition hover:border-brand-500/40 hover:bg-white/[0.04]"
              >
                View Documented Science
              </Link>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#0f1016] shadow-panel">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.12),transparent_16%),radial-gradient(circle_at_76%_24%,rgba(201,166,104,0.28),transparent_10%),radial-gradient(circle_at_68%_64%,rgba(201,166,104,0.18),transparent_18%)]" />
            <div className="absolute left-[6%] top-[48%] h-px w-[88%] bg-gradient-to-r from-transparent via-brand-300/70 to-transparent" />
            <div className="absolute right-[8%] top-[10%] h-56 w-56 rounded-full border border-brand-300/20 bg-white/[0.03] shadow-[0_0_80px_rgba(201,166,104,0.12)]" />
            <div className="absolute right-[19%] top-[19%] h-28 w-28 rounded-full border border-white/20 bg-white/[0.06]" />
            <div className="absolute right-[13%] top-[17%] h-9 w-40 rotate-[55deg] rounded-full border border-white/35 bg-gradient-to-r from-white/5 via-brand-300/20 to-white/10 shadow-[0_0_30px_rgba(201,166,104,0.16)]" />
            <div className="absolute bottom-[14%] right-[11%] h-40 w-64 rounded-[999px] border border-white/20 bg-white/[0.06]" />
            <div className="absolute bottom-[19%] right-[16%] h-28 w-52 rounded-[999px] border border-white/15 bg-gradient-to-br from-white/[0.09] to-brand-300/[0.05]" />
            <div className="absolute bottom-[24%] right-[27%] h-8 w-8 rounded-full bg-brand-300/80 shadow-[0_0_18px_rgba(201,166,104,0.75)]" />
            <div className="absolute bottom-[31%] right-[38%] h-5 w-5 rounded-full bg-parchment/75 shadow-[0_0_12px_rgba(232,230,227,0.8)]" />
            <div className="absolute bottom-[29%] right-[20%] h-6 w-6 rounded-full bg-brand-200/80 shadow-[0_0_12px_rgba(221,190,140,0.75)]" />
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.06] bg-[#111218]">
        <div className="mx-auto grid max-w-[1200px] gap-y-4 px-6 py-5 text-center md:grid-cols-2 md:text-left lg:grid-cols-4 lg:px-8">
          {SIGNALS.map((signal) => (
            <div key={signal} className="flex items-center justify-center gap-3 md:justify-start">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-500/40 bg-brand-500/10 text-brand-300">•</span>
              <span className="text-sm uppercase tracking-[0.16em] text-parchment/88">{signal}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-canvas py-24" id="journey">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <SectionEyebrow>Our Journey</SectionEyebrow>
          <h2 className="mt-8 font-display text-5xl leading-[1.02] tracking-tight text-parchment md:text-7xl">
            The Evolution of <span className="italic text-brand-300">Transformation</span>
          </h2>

          <div className="mt-16 space-y-16">
            {JOURNEY.map((item, index) => (
              <div
                key={item.number}
                className={`grid gap-8 md:grid-cols-[1fr_1fr] md:items-center ${index % 2 === 1 ? "md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1" : ""}`}
              >
                <div className="aspect-[16/10] rounded-[1.8rem] border border-white/[0.08] bg-[linear-gradient(135deg,#17181f_0%,#25283a_45%,#463826_100%)] shadow-panel" />
                <div>
                  <p className="font-display text-7xl leading-none text-brand-500/20">{item.number}</p>
                  <h3 className="mt-4 font-display text-5xl leading-tight text-parchment">{item.title}</h3>
                  <div className="mt-6 h-px w-16 bg-brand-500/80" />
                  <p className="mt-6 max-w-xl text-xl leading-9 text-subtle">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[#14141a] py-24" id="systems">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <SectionEyebrow>Product Systems</SectionEyebrow>
              <h2 className="mt-8 font-display text-5xl leading-[1.02] tracking-tight text-parchment md:text-7xl">
                Mechanism-Defined <span className="italic text-brand-300">Interventions</span>
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-subtle lg:justify-self-end">
              Keep the editorial luxury of Decision B, but restore the commercial clarity of A: real product cards,
              real tags, real entry points.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {PRODUCT_LINES.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-[1.8rem] border border-white/[0.08] bg-[#0d0e14] shadow-panel transition hover:-translate-y-1 hover:border-brand-500/30"
              >
                <div className="aspect-[1.45/1] bg-[linear-gradient(135deg,#151823_0%,#203454_42%,#625137_100%)]" />
                <div className="p-6">
                  <p className="inline-flex rounded-full border border-brand-500/35 bg-brand-500/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.18em] text-brand-300">
                    {item.label}
                  </p>
                  <h3 className="mt-4 font-display text-3xl leading-tight text-parchment">{item.name}</h3>
                  <p className="mt-4 text-base leading-7 text-subtle">{item.summary}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <Link to="/products" className="text-sm font-medium uppercase tracking-[0.16em] text-brand-300 hover:underline">
                      Learn More
                    </Link>
                    <span className="text-[0.68rem] uppercase tracking-[0.18em] text-subtle">Technical profile</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-24" id="process">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <SectionEyebrow>Process Architecture</SectionEyebrow>
          <h2 className="mt-8 font-display text-5xl leading-[1.02] tracking-tight text-parchment md:text-7xl">
            From Raw Structure to <span className="italic text-brand-300">Refined System</span>
          </h2>

          <div className="mt-16 space-y-10">
            {PIPELINE.map(([num, title, sub]) => (
              <div key={num} className="grid gap-8 border-b border-white/[0.06] pb-10 md:grid-cols-[200px_1fr] md:items-center">
                <div className="flex h-40 w-40 items-center justify-center rounded-full border border-brand-500/25 text-center font-display text-6xl text-brand-300/90">
                  {num}
                </div>
                <div>
                  <h3 className="font-display text-3xl text-parchment">{title}</h3>
                  <p className="mt-3 text-lg text-subtle">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#14141a] py-24" id="species">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <SectionEyebrow>Species Targeting</SectionEyebrow>
              <h2 className="mt-8 font-display text-5xl leading-[1.02] tracking-tight text-parchment md:text-7xl">
                Precision by <span className="italic text-brand-300">Life Stage</span>
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-subtle lg:justify-self-end">
              Bring back one of A’s strongest elements: quick commercial readability. Species and use-case targeting must stay visible.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {SPECIES.map((name) => (
              <article key={name} className="overflow-hidden rounded-[1.8rem] border border-white/[0.08] bg-[#0d0e14] shadow-panel">
                <div className="aspect-[0.9/1.05] bg-[linear-gradient(135deg,#181920_0%,#2c2f3d_50%,#625137_100%)]" />
                <div className="p-5">
                  <h3 className="font-display text-3xl text-parchment">{name}</h3>
                  <p className="mt-3 text-base leading-7 text-subtle">Species-specific formulation framing for digestive capability, production context, and intervention fit.</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <SectionEyebrow>Scientific Support</SectionEyebrow>
          <h2 className="mt-8 text-center font-display text-5xl leading-tight text-parchment md:text-6xl">
            Select Scientific References
          </h2>

          <div className="mt-12 grid gap-8 text-center md:grid-cols-2 xl:grid-cols-4">
            {REFERENCES.map((ref) => (
              <div key={ref} className="font-display text-3xl text-parchment/90">
                {ref}
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 xl:grid-cols-4">
            {REFERENCES.map((ref) => (
              <article key={`${ref}-card`} className="rounded-[1.5rem] border border-white/[0.08] bg-[#111218] p-5 shadow-panel">
                <p className="text-sm leading-7 text-subtle">
                  Representative literature supporting mechanism framing, intervention architecture, and scientific context.
                </p>
                <Link to="/documented-science" className="mt-5 inline-flex text-sm font-medium uppercase tracking-[0.16em] text-brand-300 hover:underline">
                  View Reference
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/documented-science"
              className="inline-flex items-center rounded-full border border-brand-500/45 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-brand-500/10"
            >
              View All Scientific Support
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0a0a0c] py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(201,166,104,0.12),transparent_22%)] opacity-70" />
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative z-10">
            <SectionEyebrow>Collaborate</SectionEyebrow>
            <h2 className="mt-8 font-display text-5xl leading-[1] tracking-tight text-parchment md:text-7xl">
              Build the Future <span className="italic text-brand-300">Together</span>
            </h2>
            <p className="mt-8 max-w-xl text-xl leading-9 text-subtle">
              Partner with us to translate documented science into commercial nutrition systems. We work with nutritionists, feed producers, and research institutions globally.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-canvas transition hover:bg-brand-400">
                Start Conversation
              </Link>
              <Link to="/documented-science" className="inline-flex items-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-parchment transition hover:border-brand-500/40 hover:bg-white/[0.04]">
                Technical Brief
              </Link>
            </div>
          </div>

          <div className="relative z-10 rounded-[1.9rem] border border-brand-500/15 bg-[#111218]/90 p-8 shadow-panel">
            <div className="space-y-8">
              {[
                ["Global Reach", "European manufacturing • Asian heritage • Worldwide deployment"],
                ["Science-First", "Peer-reviewed mechanisms • Validation programs • Technical support"],
                ["Partnerships", "Co-development • Feed trials • Strategic collaboration"],
              ].map(([title, body]) => (
                <div key={title} className="flex gap-5 border-b border-white/[0.06] pb-8 last:border-b-0 last:pb-0">
                  <div className="mt-3 h-px w-8 bg-brand-500/80" />
                  <div>
                    <h3 className="font-display text-3xl text-parchment">{title}</h3>
                    <p className="mt-3 text-base leading-7 text-subtle">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#0a0a0c] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-display text-[1.8rem] text-brand-300">MorphoFeed</p>
            <p className="mt-2 text-sm text-subtle">Traditional → Precision</p>
          </div>

          <div className="flex gap-3">
            {['X', 'in', '▶'].map((item) => (
              <div key={item} className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-500/20 bg-[#1a1b23] text-brand-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
