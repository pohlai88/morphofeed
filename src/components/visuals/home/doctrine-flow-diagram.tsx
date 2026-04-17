/** SKU doctrine — linear pipeline (benchmark §7.4). */
export function DoctrineFlowDiagram({ className = "" }: { className?: string }) {
  const steps = 5;
  const w = 440;
  const pad = 36;
  const usable = w - pad * 2;
  const stepW = usable / (steps - 1);
  return (
    <svg
      className={className}
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="440" height="200" rx="20" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      {Array.from({ length: steps - 1 }).map((_, i) => (
        <line
          key={i}
          x1={pad + i * stepW + 8}
          y1="100"
          x2={pad + (i + 1) * stepW - 8}
          y2="100"
          className="stroke-brand-500/45"
          strokeWidth="2"
        />
      ))}
      {Array.from({ length: steps }).map((_, i) => (
        <circle
          key={i}
          cx={pad + i * stepW}
          cy="100"
          r="14"
          className="fill-raised stroke-brand-400/70"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
