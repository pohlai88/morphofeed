import type { PropsWithChildren } from "react";

type PanelProps = PropsWithChildren<{
  className?: string;
}>;

export function Panel({ children, className = "" }: PanelProps) {
  return (
    <section
      className={[
        "relative isolate overflow-hidden rounded-[2rem] border border-white/[0.08] bg-surface/72 shadow-panel backdrop-blur-md",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_22%,rgba(9,10,12,0.18)_76%,rgba(9,10,12,0.46)_100%)]",
        "after:pointer-events-none after:absolute after:inset-0 after:bg-grain after:opacity-20",
        className,
      ].join(" ")}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/16 to-transparent"
        aria-hidden
      />
      <div className="relative p-6 md:p-8">{children}</div>
    </section>
  );
}