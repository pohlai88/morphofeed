import type { DetailField } from "@/content/morphofeed";

type Props = { field: DetailField; className?: string };

/** One abstract panel per narrative section on product family pages. */
export function SectionNarrativeVisual({ field, className = "" }: Props) {
  const base = `h-full min-h-[12rem] w-full ${className}`;
  switch (field) {
    case "morphologyProblem":
      return <MorphologyProblemVisual className={base} />;
    case "designedValue":
      return <DesignedValueVisual className={base} />;
    case "whereItFits":
      return <WhereItFitsVisual className={base} />;
    case "whatItIsNot":
      return <WhatItIsNotVisual className={base} />;
    case "validation":
      return <ValidationVisual className={base} />;
  }
}

function MorphologyProblemVisual({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="320" height="200" rx="20" className="fill-surface/90 stroke-white/[0.06]" strokeWidth="1" />
      <rect x="48" y="52" width="96" height="96" rx="12" className="stroke-brand-400/35 fill-brand-500/10" strokeWidth="1.2" />
      <rect x="176" y="52" width="96" height="96" rx="12" className="stroke-moss/35 fill-moss/10" strokeWidth="1.2" strokeDasharray="6 4" />
      <path d="M144 100h32" className="stroke-ember/45" strokeWidth="2" />
      <text x="160" y="178" textAnchor="middle" className="fill-subtle/90 text-[10px] font-mono uppercase tracking-widest">
        structure
      </text>
    </svg>
  );
}

function DesignedValueVisual({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="320" height="200" rx="20" className="fill-surface/90 stroke-white/[0.06]" strokeWidth="1" />
      <circle cx="110" cy="100" r="36" className="stroke-brand-400/30 fill-brand-500/8" strokeWidth="1.2" />
      <circle cx="210" cy="100" r="36" className="stroke-moss/35 fill-moss/10" strokeWidth="1.2" />
      <path d="M146 100h28" className="stroke-brand-300/40" strokeWidth="2" />
      <text x="160" y="178" textAnchor="middle" className="fill-subtle/90 text-[10px] font-mono uppercase tracking-widest">
        design
      </text>
    </svg>
  );
}

function WhereItFitsVisual({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="320" height="200" rx="20" className="fill-surface/90 stroke-white/[0.06]" strokeWidth="1" />
      <path d="M40 150 Q160 40 280 150" className="stroke-white/10" strokeWidth="8" strokeLinecap="round" />
      <circle cx="160" cy="88" r="14" className="fill-brand-400/35 stroke-brand-400/50" strokeWidth="1" />
      <text x="160" y="178" textAnchor="middle" className="fill-subtle/90 text-[10px] font-mono uppercase tracking-widest">
        fit
      </text>
    </svg>
  );
}

function WhatItIsNotVisual({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="320" height="200" rx="20" className="fill-surface/90 stroke-white/[0.06]" strokeWidth="1" />
      <circle cx="160" cy="100" r="58" className="stroke-ember/35 fill-transparent" strokeWidth="2" strokeDasharray="8 6" />
      <path d="M124 64 L196 136 M196 64 L124 136" className="stroke-ember/45" strokeWidth="2.5" strokeLinecap="round" />
      <text x="160" y="178" textAnchor="middle" className="fill-subtle/90 text-[10px] font-mono uppercase tracking-widest">
        boundary
      </text>
    </svg>
  );
}

function ValidationVisual({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="320" height="200" rx="20" className="fill-surface/90 stroke-white/[0.06]" strokeWidth="1" />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={70 + i * 70}
          y="72"
          width="40"
          height="56"
          rx="6"
          className="stroke-moss/40 fill-moss/10"
          strokeWidth="1"
        />
      ))}
      <path d="M88 118h56 M158 108h56" className="stroke-brand-400/35" strokeWidth="1.5" />
      <text x="160" y="178" textAnchor="middle" className="fill-subtle/90 text-[10px] font-mono uppercase tracking-widest">
        evidence
      </text>
    </svg>
  );
}
