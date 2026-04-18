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

const COLLABORATION_IMAGE =
  "https://www.figma.com/api/mcp/asset/4d47b89a-b25c-4683-8707-76a5db26272e";

function CollaborationVisual() {
  return (
    <div
      className="relative min-h-[24rem] overflow-hidden rounded-[2rem] border border-white/[0.08] bg-canvas/90 shadow-panel"
      aria-hidden
    >
      <img
        src={COLLABORATION_IMAGE}
        alt=""
        className="h-full w-full object-cover object-center opacity-45 saturate-[0.82] contrast-[1.04] brightness-[0.68]"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,12,0.96)_0%,rgba(10,10,12,0.88)_18%,rgba(10,10,12,0.58)_42%,rgba(10,10,12,0.18)_68%,rgba(10,10,12,0.08)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,12,0.88)_0%,rgba(10,10,12,0.18)_34%,rgba(10,10,12,0.12)_66%,rgba(10,10,12,0.84)_100%)]" />
      <div className="absolute inset-0 bg-grain opacity-20" />

      <div className="absolute -left-10 top-[18%] h-40 w-40 rounded-full bg-brand-500/8 blur-3xl" />
      <div className="absolute right-[8%] top-[12%] h-32 w-32 rounded-full bg-brand-300/6 blur-3xl" />
      <div className="absolute bottom-[-8%] left-[22%] h-28 w-56 rounded-full bg-brand-400/8 blur-3xl" />

      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.03]" />
    </div>
  );
}

export function CollaborationSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="collab-title">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-[#0a0a0c] shadow-panel">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(201,166,104,0.14),transparent_24%),radial-gradient(circle_at_78%_18%,rgba(58,95,150,0.14),transparent_28%),linear-gradient(180deg,rgba(10,10,12,0.94)_0%,rgba(10,10,12,0.82)_100%)]"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-30" aria-hidden />

        <div className="relative p-6 md:p-8 lg:p-10">
          <div className={HOME_SECTION_SPLIT}>
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="h-px w-16 bg-brand-500/55" />
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
                  {collaborationSection.eyebrow}
                </p>
              </div>

              <h2
                id="collab-title"
                className="max-w-[8ch] font-display text-[2.9rem] font-semibold leading-[0.94] tracking-tight text-parchment md:text-[4.1rem]"
              >
                Build the Future <span className="italic text-brand-300">Together</span>
              </h2>

              <p className="max-w-xl text-sm leading-8 text-subtle lg:text-base">
                {collaborationSection.intro}
              </p>

              <div className="rounded-[1.75rem] border border-white/[0.08] bg-canvas/72 p-5 backdrop-blur-sm md:p-6">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-brand-400">
                  Founding question
                </p>
                <p className="mt-4 font-display text-[2rem] leading-[1.02] text-parchment md:text-[2.4rem]">
                  {thesis.finalQuestion}
                </p>
                <p className="mt-4 text-base leading-8 text-brand-200/95">
                  {thesis.finalAnswer}
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <CollaborationVisual />

              <div className="grid gap-4 md:grid-cols-3">
                {PILLARS.map((pillar) => (
                  <article
                    key={pillar.title}
                    className="rounded-[1.45rem] border border-white/[0.08] bg-canvas/88 px-5 py-5 shadow-panel"
                  >
                    <h3 className="font-display text-[1.45rem] leading-tight text-parchment">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-subtle">{pillar.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-surface/75 to-raised/45 p-8 shadow-panel md:p-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-start">
              <div className="space-y-4">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-subtle">
                  Collaboration channel
                </p>
                <p className="font-display text-3xl leading-tight text-parchment">
                  {thesis.structural}
                </p>
                <p className="max-w-lg text-sm leading-8 text-subtle">
                  {collaborationSection.intro}
                </p>
              </div>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}