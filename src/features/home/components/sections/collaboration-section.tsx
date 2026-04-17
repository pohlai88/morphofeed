import { collaborationSection, thesis } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";
import { NewsletterForm } from "@/features/home/components/newsletter-form";

const PILLARS = [
  {
    title: "Global reach",
    body: "European manufacturing seriousness, Asian heritage, and worldwide deployment ambition.",
  },
  {
    title: "Science-first",
    body: "Peer-reviewed mechanisms, validation programs, and technical support grounded in real formulation use.",
  },
  {
    title: "Partnerships",
    body: "Co-development, feed trials, strategic collaboration, and regional commercial programs.",
  },
] as const;

export function CollaborationSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="collab-title">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-[#0a0a0c] shadow-panel">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(201,166,104,0.16),transparent_24%),radial-gradient(circle_at_78%_18%,rgba(58,95,150,0.16),transparent_28%),linear-gradient(180deg,rgba(10,10,12,0.9)_0%,rgba(10,10,12,0.78)_100%)]"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-35" aria-hidden />

        <div className="relative p-6 md:p-8 lg:p-10">
          <div className={HOME_SECTION_SPLIT}>
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
                {collaborationSection.eyebrow}
              </p>
              <h2
                id="collab-title"
                className="font-display text-3xl font-semibold leading-[1.02] text-parchment md:text-4xl lg:text-[3.7rem]"
              >
                {collaborationSection.title}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">
                {collaborationSection.intro}
              </p>
              <div className="rounded-[1.7rem] border border-white/[0.08] bg-canvas/70 p-5 backdrop-blur-sm">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-brand-400">Founding question</p>
                <p className="mt-4 font-display text-2xl leading-tight text-parchment md:text-[2.3rem]">
                  {thesis.finalQuestion}
                </p>
                <p className="mt-4 text-base leading-relaxed text-brand-200/95">{thesis.finalAnswer}</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/[0.08] bg-surface/30 p-6 shadow-panel md:p-8">
              <div className="space-y-5">
                {PILLARS.map((pillar) => (
                  <article key={pillar.title} className="rounded-[1.5rem] border border-white/[0.08] bg-canvas/85 px-5 py-5">
                    <h3 className="font-display text-2xl text-parchment">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-subtle">{pillar.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-surface/80 to-raised/50 p-8 shadow-panel md:p-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-start">
              <div className="space-y-4">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-subtle">Collaboration channel</p>
                <p className="font-display text-3xl leading-tight text-parchment">{thesis.structural}</p>
                <p className="max-w-lg text-sm leading-relaxed text-subtle">{collaborationSection.intro}</p>
              </div>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
