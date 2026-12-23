A minimalist design system is a small set of decisions about typography, space, colour and components that removes the choices which do not serve the task. Less Is More UI is one: an open-source system in plain CSS, built on six axioms and written so that both people and AI agents can apply it.

## What makes a design system minimalist?

Most design systems grow by addition. A new product needs a banner, so a banner component appears; a dashboard needs a badge, so a badge joins the library. After a few years the system is a catalogue of every screen ever built, and teams spend more time choosing between components than designing the interface.

A minimalist system does the opposite. It fixes a type scale, a spacing scale, one neutral palette and one accent colour, then asks every new element to justify itself. The constraint is the product: fewer options mean fewer inconsistent screens and a clearer result for the user.

Three ideas define the approach:

- **Reduce before you design.** If removing an element does not change what the user understands or can do, the element was not carrying meaning. This is the test behind [less is more](/less-is-more-ui/notes/less-is-more-applied-to-ui/), not a visual preference.
- **Structure comes from the grid and typography, not containers.** Alignment, whitespace and type hierarchy group content; borders, cards and shadows are a last resort.
- **One system, written down.** Rules live in prose, tokens in CSS custom properties, and examples in a showcase, so a designer, a developer and an agent all work from the same source.

## The six axioms

Every rule in the system follows from six principles. The full reasoning is in the [principles guide](/less-is-more-ui/docs/principles/), but the short version is:

1. **Justification.** Every pixel has a reason to be there. If it is there "just because", it is an error.
2. **Typographic dominance.** If the fonts, scale and hierarchy are right, much of the interface is already done.
3. **Material honesty.** A button is not a physical object; do not pretend it casts a shadow from a sun that does not exist.
4. **The silent grid.** Alignment creates order without lines or boxes. Twelve columns, one gutter and an 8px baseline are enough.
5. **Proximity and void.** Whitespace is an active structural tool: it groups related items and separates unrelated ones.
6. **Paradox of choice.** Fewer options increase clarity. One primary button is easier to act on than three equal ones.

## Design tokens instead of one-off values

The system ships as three small CSS files: tokens, a reset and a set of components. Tokens carry the decisions for type, spacing, colour and borders, so a change in one place propagates through the interface. There is no build step and no framework.

```css
@import "@mendiak/less-is-more-ui";

.card {
  padding: var(--space-3);
  border-top: 1px solid var(--ui-border-strong);
}

.card h3 {
  font-size: var(--step-1);
  line-height: var(--ui-leading-tight);
}
```

The [getting started guide](/less-is-more-ui/docs/getting-started/) covers installation from npm and individual imports. If you want to read the token file first, it is published as `references/tokens.css` in the package.

## Typography and the grid do the heavy lifting

Minimalist interfaces are not empty; they are organised. That organisation comes from two places:

- **Typography.** A modular scale, one sans-serif family for interface text, a mono for code and a strong contrast between heading sizes. The [typography guide](/less-is-more-ui/docs/typography/) shows the scale and pairings used here.
- **The grid.** 12 columns on desktop, 6 on tablet and 4 on mobile, with a single gutter and an 8px vertical rhythm. Elements are placed with spans, not arbitrary widths. See [the grid guide](/less-is-more-ui/docs/grid/).

Colour is treated as a signal rather than decoration: one accent colour reserved for state and emphasis, and a neutral palette for everything else. The [colour note](/less-is-more-ui/notes/color-as-signal/) explains why.

## What a minimalist system leaves out

Less Is More UI deliberately does not ship modals, carousels, date pickers or a utility-class language. Those components are either interaction problems with many edge cases or decisions better made in the product. If you need a complete component catalogue, Bootstrap or a team-owned system will fit better; the [comparison page](/less-is-more-ui/compare/) explains the trade-offs honestly.

What you get instead is a compact vocabulary: buttons, inputs, cards, filters, specification lists and icons, all obeying the same tokens. That is enough for content sites, documentation, settings screens, marketing pages and product surfaces where calm and hierarchy matter more than breadth.

## Built for people and AI agents

The same rules are distributed as an agent skill. An AI coding assistant that follows the skill applies the axioms, the spacing scale and the component patterns by default instead of producing the usual generic interface. The [AI agent skill overview](/less-is-more-ui/ai-agent-skill/) explains how it works with Claude Code, Codex, Cursor and any agent that reads project instructions.

## How to start

1. Install the skill from [skills.sh](https://www.skills.sh/mendiak/less-is-more-ui/less-is-more-ui) or the CSS package with `npm install @mendiak/less-is-more-ui`.
2. Read the [principles](/less-is-more-ui/docs/principles/) before copying components.
3. Run the [design checklist](/less-is-more-ui/docs/checklist/) against one existing screen.
4. Compare a noisy screen with its essential version in the [case studies](/less-is-more-ui/case-studies/).

Start small: one screen, one pass of removal, one set of tokens. The system is deliberately easy to adopt in an afternoon and hard to outgrow.
