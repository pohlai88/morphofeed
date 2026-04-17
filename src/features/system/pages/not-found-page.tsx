import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-parchment">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-400">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold">Page not found</h1>
        <p className="mt-3 max-w-md text-center text-subtle">
          The route does not exist. Return to MorphoFeed to continue.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full border border-brand-500/50 bg-brand-900/40 px-6 py-3 text-sm font-medium text-brand-200 transition hover:bg-brand-900/60 hover:text-parchment"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
