import { doctrineSection } from "@/content/morphofeed";

export function DoctrineSection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="doctrine-title">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand-400">
        {doctrineSection.eyebrow}
      </p>
      <h2
        id="doctrine-title"
        className="mt-3 font-display text-3xl font-semibold text-parchment md:text-4xl"
      >
        {doctrineSection.title}
      </h2>
      <p className="mt-4 max-w-3xl text-subtle leading-relaxed">{doctrineSection.intro}</p>
      <ol className="mt-10 space-y-4 border-l-2 border-brand-700/40 pl-6">
        {doctrineSection.steps.map((step, i) => (
          <li key={step} className="relative">
            <span className="absolute -left-[1.65rem] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-raised text-xs font-semibold text-brand-400">
              {i + 1}
            </span>
            <p className="font-display text-lg text-parchment">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
