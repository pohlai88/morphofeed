/** Six product lines — orbital sketch (documented science). */
export function ScienceProductLinesDiagram({
  lineCount = 6,
  className = "",
}: {
  lineCount?: number;
  className?: string;
}) {
  const n = Math.min(Math.max(lineCount, 3), 8);
  const cx = 220;
  const cy = 150;
  const r = 100;
  return (
    <svg
      className={`h-full w-full object-contain ${className}`}
      viewBox="0 0 440 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <radialGradient id="sciCore" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="rgba(92,107,82,0.35)" />
          <stop offset="100%" stopColor="rgba(9,10,12,0.2)" />
        </radialGradient>
      </defs>
      <rect width="440" height="300" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <ellipse cx={cx} cy={cy} rx="120" ry="88" fill="url(#sciCore)" className="stroke-moss/25" strokeWidth="1" />
      {Array.from({ length: n }).map((_, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return (
          <g key={i}>
            <line
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              className="stroke-moss/30"
              strokeWidth="1"
            />
            <circle cx={x} cy={y} r="11" className="fill-raised stroke-moss/45" strokeWidth="1" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="22" className="fill-surface stroke-moss/40" strokeWidth="1.5" />
    </svg>
  );
}
