import type { PropsWithChildren } from "react";

export function Panel({ children }: PropsWithChildren) {
  return (
    <section className="rounded-[2rem] border border-white/[0.08] bg-surface/80 p-6 shadow-panel backdrop-blur-sm">
      {children}
    </section>
  );
}
