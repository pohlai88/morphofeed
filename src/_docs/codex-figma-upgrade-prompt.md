# Codex (GPT-5.4) prompt — Figma MCP + MorphoFeed rules

Copy everything inside the fence below into Codex. Adjust the **Task** line at the bottom for your scope.

````markdown
You are working in the **MorphoFeed** repo: React 18, Vite 7, React Router 6, Tailwind 3, TypeScript strict.

## Read first (in order)

1. **`AGENTS.md`** (repo root) — skills, rules, MCP hints.
2. **`.cursor/skills/morphofeed-commercial-web-doctrine/SKILL.md`** — commercial IA, brand vs proof, prose→interface, critique loops (read **`reference.md`** in that folder for full prompt blocks).
3. **`.cursor/rules/figma-morphofeed.mdc`** — Figma `fileKey`, nodes, token mapping, MCP workflows.
4. **`.cursor/rules/design-content-balance.mdc`** — optional 30/70 visual/text **guideline** (not a mandate for filler diagrams).
5. **`.cursor/skills/morphofeed-ui-quality/SKILL.md`** — restrained, editorial UI polish (prefer this over busy generic schematics).
6. **`src/_docs/figma-sds-component-keys.json`** — Simple Design System `libraryKey`, component keys, node IDs.

## Non-negotiables

- **Copy:** `src/content/morphofeed.ts` is the source of truth. Do **not** replace marketing strings from Figma unless the user explicitly changes copy there.
- **Colors / type:** Map Figma hex to semantic tokens in `tailwind.config.ts` + `src/styles/index.css` (`canvas`, `surface`, `raised`, `parchment`, `subtle`, `brand`, `ember`, `moss`; display/body fonts as already wired).
- **Layout:** App shell `src/components/layout/app-shell.tsx`; home sections under `src/features/home/components/sections/`.
- **Figma skills order (when using write-capable Figma):** Read **`%USERPROFILE%\.cursor\skills\figma-use\SKILL.md`** then **`figma-generate-design`** / **`figma-implement-design`** as appropriate. On `use_figma` calls include `skillNames` per those skills (e.g. `figma-use`, `figma-generate-design`).

## Figma MCP reference (read + write)

- **Design file:** `fileKey` **`1havEKL6hsAVb4EDdYeIWm`**
- **Useful nodes:** SDS home wrapper **`2:2`**; HTML capture reference **`6:153`** — `https://www.figma.com/design/1havEKL6hsAVb4EDdYeIWm?node-id=6-153`
- **SDS library key:** see `src/_docs/figma-sds-component-keys.json` → `simpleDesignSystemLibraryKey`; scope **`search_design_system`** with `includeLibraryKeys` to that key.
- **Typical flow:**
  1. **`search_design_system`** — find component keys for blocks you need.
  2. **`use_figma`** — compose/update frames using SDS instances (follow figma-use / figma-generate-design skills).
  3. **`get_design_context`** + **`get_screenshot`** on the chosen `node-id` — treat output as **reference**, then implement in React with **project tokens**, not pasted arbitrary Tailwind from Figma.
  4. Optional: **`generate_figma_design`** for localhost capture when you need layout/image parity (follow skill; remove any temporary capture script from `index.html` after).

## What to deliver

- **Code:** Upgrade the website (start with **Home** unless told otherwise): calmer layout, token-correct styling, no duplicate filler diagrams unless they match brand; align section structure with `src/features/home/pages/home-page.tsx`.
- **Verify:** `npm run lint` and `npm run build` pass.

## Task

[Describe your scope here, e.g. “Polish Home sections to match frame node X-Y; remove generic SVG clutter; keep all copy in morphofeed.ts.”]
````

## Notes

- Codex must have **Figma MCP** (or equivalent tools) enabled; map tool names to your host if they differ from Cursor.
- Personal Figma skills on Windows: **`%USERPROFILE%\.cursor\skills\`** (`figma-use`, `figma-generate-design`, `figma-implement-design`, etc.).
