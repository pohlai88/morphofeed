import type { PropsWithChildren } from "react";

export function Panel({ children }: PropsWithChildren) {
  return (
    <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-panel">
      {children}
    </section>
  );
}
