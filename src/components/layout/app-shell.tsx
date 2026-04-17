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
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <NavLink to="/" className="group block">
            <p className="font-display text-2xl font-semibold tracking-tight text-parchment transition group-hover:text-brand-300">
              MorphoFeed
            </p>
            <p className="text-xs text-subtle">Morphology-engineered ingredients</p>
          </NavLink>
          <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    "rounded-full px-3 py-2 text-sm font-medium transition sm:px-4",
                    isActive
                      ? "bg-white/[0.08] text-brand-300"
                      : "text-subtle hover:bg-white/[0.05] hover:text-parchment",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href="/#product-architecture"
              className="rounded-full px-3 py-2 text-sm font-medium text-subtle transition hover:bg-white/[0.05] hover:text-parchment sm:px-4"
            >
              Architecture
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <Outlet />
      </main>
      <footer className="border-t border-white/[0.08] bg-surface/30 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg text-parchment/90">MorphoFeed</p>
            <p className="mt-2 max-w-sm text-sm text-subtle">{thesis.structural}</p>
          </div>
          <p className="max-w-md text-sm text-subtle italic">{thesis.finalAnswer}</p>
        </div>
      </footer>
    </div>
  );
}
