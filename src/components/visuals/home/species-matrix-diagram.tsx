/** Application matrix — abstract grid backdrop (benchmark §7.6). */
export function SpeciesMatrixDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 440 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="440" height="260" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <g opacity="0.35" className="stroke-brand-500/25" strokeWidth="0.75">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} x1={40 + i * 48} y1="32" x2={40 + i * 48} y2="228" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h${i}`} x1="32" y1={44 + i * 32} x2="408" y2={44 + i * 32} />
        ))}
      </g>
      <rect x="120" y="88" width="200" height="96" rx="12" className="fill-brand-900/40 stroke-brand-500/25" strokeWidth="1" />
      <circle cx="220" cy="136" r="28" className="fill-brand-500/15 stroke-brand-400/40" strokeWidth="1.5" />
    </svg>
  );
}
