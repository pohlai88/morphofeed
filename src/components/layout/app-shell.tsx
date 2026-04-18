import { NavLink, Outlet } from "react-router-dom";
import { thesis } from "@/content/morphofeed";

const navItems: { label: string; to: string; end?: boolean }[] = [
  { label: "Home", to: "/", end: true },
  { label: "Documented science", to: "/documented-science" },
  { label: "Products", to: "/products" },
];

export function AppShell() {
  return (
    <div className="min-h-screen bg-canvas text-parchment">
      <header className="sticky top-0 z-50 border-b border-white/[0.05] bg-canvas/78 backdrop-blur-2xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/20 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_50%_-120%,rgba(184,132,45,0.08),transparent_38%)]" />

        <div className="relative mx-auto flex max-w-[78rem] flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-6 lg:px-8">
          <NavLink to="/" className="group block">
            <p className="font-display text-[2rem] font-semibold leading-none tracking-tight text-parchment transition group-hover:text-brand-300">
              MorphoFeed
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-subtle">
              Traditional → Precision
            </p>
          </NavLink>

          <nav className="relative flex flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.02] p-1 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_12px_40px_rgba(0,0,0,0.2)] sm:gap-1.5">
            <div
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.06),transparent_48%)]"
              aria-hidden
            />
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end === true}
                className={({ isActive }) =>
                  [
                    "relative rounded-full px-3 py-2 text-sm font-medium transition sm:px-4",
                    isActive
                      ? "bg-white/[0.07] text-brand-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                      : "text-subtle hover:bg-white/[0.04] hover:text-parchment",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href="/#product-architecture"
              className="relative rounded-full px-3 py-2 text-sm font-medium text-subtle transition hover:bg-white/[0.04] hover:text-parchment sm:px-4"
            >
              Architecture
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[78rem] px-5 py-10 md:px-6 md:py-14 lg:px-8">
        <Outlet />
      </main>

      <footer className="relative border-t border-white/[0.06] bg-surface/20 py-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/16 to-transparent" />
        <div className="mx-auto grid max-w-[78rem] gap-8 px-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:px-6 lg:px-8">
          <div>
            <p className="font-display text-lg text-parchment/90">MorphoFeed</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-subtle">{thesis.structural}</p>
            <p className="mt-6 text-[11px] leading-snug text-subtle/70">
              Photography on this site is sourced from{" "}
              <a
                href="https://unsplash.com/license"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-400/90 underline-offset-2 hover:text-brand-300 hover:underline"
              >
                Unsplash
              </a>{" "}
              and self-hosted for performance.
            </p>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-subtle italic">{thesis.finalAnswer}</p>
        </div>
      </footer>
    </div>
  );
}