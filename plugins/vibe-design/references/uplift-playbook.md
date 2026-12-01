# Uplift playbook

Bring an existing screen up to the design system. Structure before polish.

**Understand**
1. The page's job and users (page review). Ask if unclear.
2. Read the code fully. List the components and raw values used.
3. Map the hierarchy: what matters most, what is noise.

**Structure**
4. Canvas, surface, modal: page header (title, subtitle, primary action) on the canvas; content on raised surfaces; modals only for blocking decisions.
5. Consolidate: merge small cards into fewer, richer surfaces.
6. Categories? A list-detail or two-column browse layout at wide widths.

**Modernise**
7. Raw values → tokens. Framework default spacing and breakpoints → the project's.
8. Deprecated components → their replacements (heuristics → migration table).
9. Layout that depends on the window → layout that depends on the container where the stack supports it.

**Refine**
10. Three type styles on the page at most. Metadata smaller and muted.
11. Remove decorative icons. De-escalate colour that does not need action now.
12. Copy: plain language, the "so what", units on numbers.

**Polish**
13. Motion that explains state changes, staggered, honouring reduced motion.
14. Annotate judgment calls in code with the project's design tag.
15. List trade-offs for the user, then hand off to design-qa.
