# MorphoFeed commercial web doctrine — reference

## Interface translation table

| Content type | Prefer |
|--------------|--------|
| Intro paragraph | Hero statement + concise subheadline |
| List of products | Product architecture grid / cards |
| Mechanism explanations | Mechanism modules or cards (paired visuals when appropriate) |
| Research themes | Proof modules |
| References | Science / reference section (structured, scannable) |
| Long closing | CTA block |

---

## Master prompt pattern (full)

Use as a Codex/Cursor user message when kicking off a page redesign:

> Reclassify this artifact before designing. It is not a document, article, or technical note. It is a **premium commercial website** for a **science-backed product platform**.
>
> First define:
>
> 1. The **job of the page** (one sentence)
> 2. **Visitor types** (who lands here)
> 3. **Trust model** (what proof means for this page)
> 4. **Conversion path** (primary next actions)
>
> Then transform the content into:
>
> - Hero
> - Proof or credibility strip (optional but recommended)
> - Product architecture section
> - Mechanism section (if needed)
> - Outcomes or value section (if needed)
> - Scientific support / references section
> - CTA / footer actions
>
> Use industry-benchmark hierarchy:
>
> - Strong headline
> - Concise subheadline
> - Modular cards instead of dense paragraphs
> - Visible trust cues
> - Clear next actions
>
> Avoid:
>
> - Documentation feel
> - Academic article feel
> - Too much text without hierarchy
> - Generic SaaS styling
> - Undifferentiated sections
>
> The output must feel **premium, scientific, commercial, and credible**. Map implementation to the repo’s design tokens and content source of truth in `src/content/morphofeed.ts` unless the user approves copy changes.

---

## Command phrases library

### Strategy

- “Reclassify this as a commercial website, not a documentation page.”
- “Separate brand identity, product architecture, and scientific proof.”
- “Convert prose into interface.”
- “Design for scan behavior, not reading behavior.”
- “Use science as trust architecture, not as the whole page personality.”
- “Reduce explanation, increase hierarchy.”
- “Make it premium by being more disciplined, not more decorative.”
- “Build a website that positions, guides, and converts.”

### Visual direction (adapt to MorphoFeed tokens in implementation)

- “Use a darker institutional tone with premium biotech energy.”
- “Favor modular cards, trust strips, and clear sections over long narrative text.”
- “Create strong contrast and controlled whitespace.”
- “Avoid generic stock-biotech brochure aesthetics.”
- “Make the product platform legible in one screen.”

### Critique

- “This still reads like documentation; redesign it as a brand surface.”
- “This still feels like content, not interface.”
- “Too many words, not enough hierarchy.”
- “Too much science article, not enough product architecture.”
- “Too generic; differentiate the brand.”

---

## Internal critique questions (checklist)

### Strategic

- Is this a website or still a document?
- Does the first screen position the brand clearly?
- Is science supporting the brand, or replacing it?
- Can a visitor understand the product platform in about 10 seconds?

### Design

- Is hierarchy clear?
- Are sections too word-heavy?
- Are product lines visually structured?
- Is the CTA path obvious?
- Is the site differentiated or generic?

### Brand

- Does this feel premium?
- Does this feel modern?
- Does this feel like a serious company?
- Would a stakeholder call this market-ready?
