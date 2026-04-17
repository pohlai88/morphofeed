# Developer Handoff

## Repository state

This repository is a React + TypeScript + Vite SPA scaffold for the MorphoFeed website.

Current stack:

- React 18
- TypeScript 5
- Vite 8
- React Router
- Tailwind CSS
- TanStack Query
- Zustand
- React Hook Form + Zod
- Vitest
- Playwright
- Prettier + EditorConfig

Core scripts:

- `cmd /c npm run dev`
- `cmd /c npm run build`
- `cmd /c npm test`
- `cmd /c npm run format`
- `cmd /c npm run format:check`

Known environment note:

- On this machine, `npm` may be blocked in PowerShell because of script policy. Use `cmd /c npm ...` when needed.

---

## What is already done

- SPA scaffold created and verified.
- Build pipeline upgraded to `vite@8` and `vitest@4`.
- `npm audit` cleaned to `0 vulnerabilities`.
- Prettier configured at the repo root.
- `.editorconfig` configured at the repo root.
- TypeScript build artifacts are no longer emitted into the repo during normal builds.
- Git repo initialized and linked to GitHub remote.

Verification status at handoff:

- `npm run build`: passes
- `npm test`: passes with `--passWithNoTests`
- `npm run format:check`: passes

---

## Current code status

The current implemented UI is still a starter scaffold, not the final MorphoFeed website.

Current homepage:

- [src/features/home/pages/home-page.tsx](/d:/NEXUSCANON/Morphi/src/features/home/pages/home-page.tsx:1)

What it currently does:

- shows a generic starter hero,
- shows a sample API health panel,
- shows a project-shape panel,
- shows a sample newsletter form.

What it does **not** do yet:

- implement the MorphoFeed brand story,
- implement the `Documented Science` section,
- implement the product-line architecture,
- implement the species / life-stage logic,
- implement the premium cultural-to-precision visual system.

In short:

**the codebase is technically clean, but the homepage content/design is still behind the strategy documents.**

---

## Source-of-truth strategy docs

Primary strategy brief:

- [src/\_docs/benchmark_based_website_redesign_brief_v3.md](/d:/NEXUSCANON/Morphi/src/_docs/benchmark_based_website_redesign_brief_v3.md:1)

Supporting earlier versions:

- [src/\_docs/benchmark_based_website_redesign_brief.md](/d:/NEXUSCANON/Morphi/src/_docs/benchmark_based_website_redesign_brief.md:1)
- [src/\_docs/benchmark_based_website_redesign_brief_v2.md](/d:/NEXUSCANON/Morphi/src/_docs/benchmark_based_website_redesign_brief_v2.md:1)

Product-line / documented science brief:

- [src/\_docs/product-line/morphofeed.md](/d:/NEXUSCANON/Morphi/src/_docs/product-line/morphofeed.md:1)

Planning conclusion from the current strategy:

- outer brand: cultural transformation evolves into modern precision nutrition
- inner product logic: mechanism-defined ingredient platform
- commercial message: structurally trapped feed value converted into measurable ingredient systems

---

## Brand and product planning summary

The current intended direction is:

- `MorphoFeed` is the stronger company/platform identity
- `Morphi` should function as an internal doctrine / visual system / architecture layer

Homepage order currently favored by planning:

1. Hero
2. Why conventional ingredients plateau
3. Proof and capability
4. Morphi doctrine
5. Documented science
6. Product architecture
7. Species and life-stage fit
8. Heritage to science bridge
9. Collaboration

Product-line architecture currently recognized in planning:

- SignalQuench
- BiofilmX
- AcidFlux
- PeptiCore
- PhagePrime
- ColoniQ

Important positioning note:

- `PhagePrime` is treated as an **advanced commercial line**
- it is **not** to be described as beta, experimental, or speculative
- the mechanism is technically valid, but market education burden is higher

---

## Important implementation gap

The strategy docs are now far more advanced than the front-end implementation.

That means the next meaningful work is not tooling.
It is product/brand implementation in code.

The next developer should assume:

- the repo is ready to build on,
- the homepage needs a substantial redesign,
- the design should be implemented directly in code unless a Figma step is explicitly needed,
- supporting assets can be generated or composed later, but the section architecture should come first.

---

## Recommended next steps

### Priority 1

Replace the current starter homepage with a MorphoFeed-specific homepage structure based on the `v3` brief.

### Priority 2

Create a low-text homepage content system with:

- one strong headline per section,
- one short support sentence,
- evidence-oriented microcopy,
- placeholders for custom visuals and diagrams.

### Priority 3

Implement the `Documented Science` section using the product-line brief without turning it into a long article.

### Priority 4

Translate the product lines into deeper page architecture:

- overview page,
- line-level summaries,
- technical detail pages if needed.

### Priority 5

Clean encoding issues in the strategy docs.

There are some mojibake characters in the markdown files, for example:

- `â€œ`
- `â€”`
- `â„¢`

The content is still readable, but it should be normalized before publishing or reusing the text in UI copy.

---

## File map for likely next edits

High-probability files for the next developer:

- [src/features/home/pages/home-page.tsx](/d:/NEXUSCANON/Morphi/src/features/home/pages/home-page.tsx:1)
- [src/components/layout/app-shell.tsx](/d:/NEXUSCANON/Morphi/src/components/layout/app-shell.tsx:1)
- [src/components/ui/panel.tsx](/d:/NEXUSCANON/Morphi/src/components/ui/panel.tsx:1)
- [src/styles/index.css](/d:/NEXUSCANON/Morphi/src/styles/index.css:1)
- [tailwind.config.ts](/d:/NEXUSCANON/Morphi/tailwind.config.ts:1)

If the product pages are implemented, expect new feature directories under:

- `src/features/`

---

## Remote

Current GitHub remote:

- `https://github.com/pohlai88/morphofeed.git`

Primary branch:

- `main`
