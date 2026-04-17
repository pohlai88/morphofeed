import { Panel } from "@/components/ui/panel";
import { useHealthQuery } from "@/features/home/hooks/use-health-query";

/** Shown only in development — backend connectivity check. */
export function DevHealthStrip() {
  const healthQuery = useHealthQuery();

  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <section className="opacity-80" aria-label="Development API status">
      <Panel>
        <h2 className="font-display text-lg text-subtle">API (dev only)</h2>
        <p className="mt-1 text-xs text-subtle">
          Query against <code className="text-parchment/70">VITE_API_URL</code> with fallback to{" "}
          <code className="text-parchment/70">/api</code>.
        </p>
        <div className="mt-3 rounded-2xl bg-canvas/50 p-4 font-mono text-xs">
          {healthQuery.isLoading && <p className="text-subtle">Checking backend…</p>}
          {healthQuery.isError && (
            <p className="text-ember">Backend unavailable. Add `/api/health` when ready.</p>
          )}
          {healthQuery.data && (
            <div className="space-y-1 text-subtle">
              <p>Status: {healthQuery.data.status}</p>
              <p>Timestamp: {healthQuery.data.timestamp}</p>
            </div>
          )}
        </div>
      </Panel>
    </section>
  );
}
