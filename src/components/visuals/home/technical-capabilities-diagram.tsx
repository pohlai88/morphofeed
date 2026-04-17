/** Six capabilities — ring layout (benchmark §7.7). */
export function TechnicalCapabilitiesDiagram({
  count = 6,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const n = Math.min(Math.max(count, 4), 8);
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
      <rect width="440" height="300" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="78" className="stroke-brand-700/35" strokeWidth="1" strokeDasharray="6 8" fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="16" className="fill-raised stroke-brand-400/55" strokeWidth="1.25" />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              className="fill-brand-300 font-mono font-semibold"
              style={{ fontSize: "10px" }}
            >
              {(i + 1).toString().padStart(2, "0")}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="22" className="fill-surface/95 stroke-brand-500/35" strokeWidth="1" />
    </svg>
  );
}
