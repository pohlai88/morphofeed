import { Panel } from "@/components/ui/panel";
import { NewsletterForm } from "@/features/home/components/newsletter-form";
import { useHealthQuery } from "@/features/home/hooks/use-health-query";

export function HomePage() {
  const healthQuery = useHealthQuery();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Panel>
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.25em] text-brand-700">Starter Stack</p>
            <div className="space-y-4">
              <h1 className="max-w-2xl font-display text-5xl leading-tight">
                A scalable SPA baseline for Morphi.
              </h1>
              <p className="max-w-2xl text-lg text-black/70">
                This scaffold separates routing, API access, server state, forms, and reusable UI so
                the app can grow without collapsing into a single `src` folder.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              {["React", "TypeScript", "Vite", "Tailwind", "TanStack Query", "Zustand"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/10 bg-paper px-4 py-2 text-black/70"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </Panel>

        <Panel>
          <div className="space-y-4">
            <h2 className="font-display text-2xl">API connectivity</h2>
            <p className="text-black/70">
              Example query against `VITE_API_URL` with fallback to `/api`.
            </p>
            <div className="rounded-3xl bg-paper p-4 text-sm">
              {healthQuery.isLoading && <p>Checking backend...</p>}
              {healthQuery.isError && (
                <p className="text-red-700">Backend unavailable. Add `/api/health` when ready.</p>
              )}
              {healthQuery.data && (
                <div className="space-y-1">
                  <p>Status: {healthQuery.data.status}</p>
                  <p>Timestamp: {healthQuery.data.timestamp}</p>
                </div>
              )}
            </div>
          </div>
        </Panel>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Panel>
          <div className="space-y-4">
            <h2 className="font-display text-2xl">Project shape</h2>
            <ul className="space-y-2 text-black/70">
              <li>`app/` for global client state</li>
              <li>`components/` for shared UI and layout</li>
              <li>`features/` for domain-specific screens, hooks, and API calls</li>
              <li>`lib/` for infrastructure such as HTTP and query config</li>
              <li>`styles/` for tokens and global layers</li>
            </ul>
          </div>
        </Panel>

        <Panel>
          <NewsletterForm />
        </Panel>
      </section>
    </div>
  );
}
