import { collaborationSection, thesis } from "@/content/morphofeed";
import { NewsletterForm } from "@/features/home/components/newsletter-form";

export function CollaborationSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="collab-title">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
        {collaborationSection.eyebrow}
      </p>
      <h2
        id="collab-title"
        className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl"
      >
        {collaborationSection.title}
      </h2>
      <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{collaborationSection.intro}</p>
      <div className="mt-8 rounded-2xl border border-white/[0.08] bg-surface/40 p-6 md:p-8">
        <p className="font-display text-lg text-parchment">{thesis.finalQuestion}</p>
        <p className="mt-3 text-sm leading-relaxed text-brand-200/95">{thesis.finalAnswer}</p>
      </div>
      <div className="mt-10 rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-surface/80 to-raised/50 p-8 md:p-10">
        <NewsletterForm />
      </div>
    </section>
  );
}
