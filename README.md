# Morphi SPA Scaffold

This repo now contains a pragmatic SPA starter based on:

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Vitest
- Playwright

## Structure

```text
src/
  app/          global app state
  components/   shared UI and layout
  features/     feature-first pages, hooks, and API access
  lib/          client infrastructure
  styles/       global styles
  test/         test setup
```

## Run

Use Command Prompt instead of PowerShell if script policy blocks `npm`.

```bash
cmd /c npm install
cmd /c npm run dev
```

## API

Set `VITE_API_URL` if your backend is not mounted at `/api`.

Example health endpoint expected by the sample page:

```text
GET /api/health
{
  "status": "ok",
  "timestamp": "2026-04-17T10:00:00.000Z"
}
```
