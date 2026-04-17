import { Outlet, NavLink } from "react-router-dom";

const navItems = [{ label: "Home", to: "/" }];

export function AppShell() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-black/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <p className="font-display text-2xl tracking-tight">Morphi</p>
            <p className="text-sm text-black/60">SPA foundation for product delivery</p>
          </div>
          <nav className="flex items-center gap-4 text-sm font-medium">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? "text-brand-700" : "text-black/60 transition hover:text-ink"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
