import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-700">404</p>
        <h1 className="font-display text-4xl">Page not found</h1>
        <p className="text-black/70">The route does not exist in this SPA scaffold.</p>
        <Link
          to="/"
          className="inline-flex rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition hover:bg-brand-700"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
