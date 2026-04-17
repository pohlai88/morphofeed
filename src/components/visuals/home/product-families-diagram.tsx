/** Portfolio families as a hub — six spokes (benchmark §7.5). */
export function ProductFamiliesDiagram({
  count = 6,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const cx = 220;
  const cy = 140;
  const r = 92;
  const nodes = Math.min(Math.max(count, 1), 8);
  return (
    <svg
      className={`h-full w-full object-contain ${className}`}
      viewBox="0 0 440 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="440" height="280" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="36" className="fill-raised/95 stroke-brand-500/40" strokeWidth="1.5" />
      <text
        x={cx}
        y={cy + 5}
        textAnchor="middle"
        className="fill-brand-200 font-display text-[11px] font-semibold"
        style={{ fontSize: "11px" }}
      >
        Families
      </text>
      {Array.from({ length: nodes }).map((_, i) => {
        const angle = (-Math.PI / 2 + (i * 2 * Math.PI) / nodes) % (2 * Math.PI);
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return (
          <g key={i}>
            <line
              x1={cx + 28 * Math.cos(angle)}
              y1={cy + 28 * Math.sin(angle)}
              x2={x - 10 * Math.cos(angle)}
              y2={y - 10 * Math.sin(angle)}
              className="stroke-brand-600/40"
              strokeWidth="1.25"
            />
            <circle cx={x} cy={y} r="12" className="fill-surface stroke-brand-400/55" strokeWidth="1" />
          </g>
        );
      })}
    </svg>
  );
}
