# Heuristics

<!-- Practical rules below the principles. Every section is short; cite principles by name. -->

## Layout and surfaces

- Fewer, richer surfaces over many small cards. Before accepting a page of cards, ask whether they can merge.
- One spatial rhythm (a base unit and its multiples). Spacing comes from tokens only.
- Page structure: title and primary action first; content on raised surfaces; modals only for decisions that block.

## Colour and urgency

- Colour signals urgency, so de-escalate by default: a state that does not need action today is neutral, not red.
- Status is icon + word + colour, never colour alone.

## Type and copy

- Three or four type styles carry the whole product. A new size is a token decision, not a local one.
- Plain language that says the "so what". Numbers with their unit. No placeholder copy in a PR.

## Motion

- Motion explains a change of state; it never carries information on its own. Every animation honours reduced motion.
- Stagger entries; never fire several animations at once.

## Data honesty

- Never show invented data as if it were real. Empty, loading and error states are designed, not left to defaults.
- Approximate numbers say so.

## Defaults agents get wrong (read first)

<!-- Add to this list every time you correct an agent. Each line: what it does, what to do instead. -->

- Invents a colour or spacing value "close to" a token. → Use the token, or name the gap.
- Wraps everything in a card with a shadow. → Flat surfaces with a border; cards only for grouped, actionable content.
- Adds a decorative icon to every heading. → Icons only where they help someone scan or act.
- Makes failed/inactive states red. → Neutral unless someone must act now.
- Centres everything. → Align to a grid; centre only short, standalone content.
- Uses Tailwind or framework default breakpoints and spacing. → The project's tokens and width classes.
- Ships an icon-only button without a label. → Accessible label always; visible label when the icon is not universal.
- Checks only light mode at default text size. → Light and dark, default and largest text, narrow and wide.
- Builds a new component when a registry one fits with a variant. → Search `components.json` first.
- Writes lorem ipsum or "Item 1, Item 2". → Realistic, localised fixtures.

## Don't do this

- …

## Migration table

| Deprecated | Use instead | Notes |
|---|---|---|
