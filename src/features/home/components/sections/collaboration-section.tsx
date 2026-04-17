import { collaborationSection, thesis } from "@/content/morphofeed";
import { HOME_SECTION_SPLIT } from "@/features/home/components/home-section-layout";
import { NewsletterForm } from "@/features/home/components/newsletter-form";

export function CollaborationSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="collab-title">
      <div className={HOME_SECTION_SPLIT}>
        <div className="space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
            {collaborationSection.eyebrow}
          </p>
          <h2
            id="collab-title"
            className="font-display text-3xl font-semibold text-parchment md:text-4xl"
          >
            {collaborationSection.title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-subtle lg:text-base">
            {collaborationSection.intro}
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/[0.08] bg-surface/45 p-6 shadow-panel md:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-brand-400">
            Founding question
          </p>
          <p className="mt-4 font-display text-3xl leading-tight text-parchment md:text-[2.5rem]">
            {thesis.finalQuestion}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-200/95">
            {thesis.finalAnswer}
          </p>
        </div>
      </div>
      <div className="mt-8 rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-surface/80 to-raised/50 p-8 shadow-panel md:p-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-start">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-subtle">
              Collaboration channel
            </p>
            <p className="font-display text-3xl leading-tight text-parchment">
              {thesis.structural}
            </p>
            <p className="max-w-lg text-sm leading-relaxed text-subtle">
              {collaborationSection.intro}
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
