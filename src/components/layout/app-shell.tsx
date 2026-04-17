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
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-canvas/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[78rem] flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-6 lg:px-8">
          <NavLink to="/" className="group block">
            <p className="font-display text-2xl font-semibold tracking-tight text-parchment transition group-hover:text-brand-300">
              MorphoFeed
            </p>
            <p className="text-xs text-subtle">Morphology-engineered ingredients</p>
          </NavLink>
          <nav className="flex flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-surface/55 p-1 sm:gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end === true}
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
      <main className="mx-auto max-w-[78rem] px-5 py-12 md:px-6 md:py-16 lg:px-8">
        <Outlet />
      </main>
      <footer className="border-t border-white/[0.08] bg-surface/20 py-10">
        <div className="mx-auto grid max-w-[78rem] gap-8 px-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:px-6 lg:px-8">
          <div>
            <p className="font-display text-lg text-parchment/90">MorphoFeed</p>
            <p className="mt-2 max-w-sm text-sm text-subtle">{thesis.structural}</p>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-subtle italic">{thesis.finalAnswer}</p>
        </div>
      </footer>
    </div>
  );
}
