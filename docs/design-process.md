# Interface Design Process

A minimal interface is not produced by adding a filter at the end. It comes from a sequence of decisions: define what the screen is for, give it a structure, let type and space carry the hierarchy, then remove whatever is left over. Follow these six steps in order whenever you design or generate a screen.

## Step 1 — Define the main task

Identify the primary purpose of the interface in one sentence. Examples: reading a long article, exploring a data set, submitting a form, comparing two options, navigating a documentation tree, or confirming a purchase.

Write the sentence down. The layout should revolve around this task, and every section that does not help the user complete it is a candidate for removal. If two tasks seem equally primary, split them into separate views or choose one for this screen.

## Step 2 — Construct the grid

Define the structure before writing components, following Müller-Brockmann:

- **Columns:** 12 on desktop, 6 on tablet, 4 on mobile.
- **Gutters:** one value from the spacing scale (16px on desktop, 8px on mobile).
- **Baseline:** an 8px vertical rhythm. Every line-height, margin and gap lands on it.
- **Placement:** use grid spans, not arbitrary widths.

Prefer a single-column reading measure inside the grid (roughly 60–75 characters for body text). Avoid nesting containers: a section inside a panel inside a card multiplies alignment rules and usually adds nothing the grid could not do. The [grid guide](/less-is-more-ui/docs/grid/) contains the CSS.

## Step 3 — Typography first

Let typography define the hierarchy before adding any borders, backgrounds or icons. Choose a modular scale, assign the page title, section heading and body to different steps of that scale, and check that the jump between levels is obvious at a glance.

Use clear headings, readable paragraph text and a limited number of font variations — in most interfaces one sans-serif family and one monospace are enough. If a section still does not stand out, increase the difference in size, weight or space rather than reaching for a coloured box. The [typography guide](/less-is-more-ui/docs/typography/) covers scale, pairings and rhythm.

## Step 4 — Use whitespace

Whitespace improves readability, focus and structure. Put more space before a heading than after it so the heading belongs to the content that follows. Use larger gaps to separate sections and smaller gaps to group related items, so proximity does the work that lines and boxes would otherwise do.

Avoid dense layouts: if two blocks feel cramped, first ask whether one of them can be removed, then increase the gap from the spacing scale. Generous spacing is not wasted space; it is what makes the remaining content easy to scan.

## Step 5 — Simplify

After generating the first version of the interface, run a subtractive pass:

- remove unnecessary elements and containers
- reduce visual noise (shadows, gradients, redundant icons, extra colours)
- increase whitespace where the layout feels crowded
- keep only essential components

A useful question at every element is: "what breaks if this is removed?" If nothing breaks, leave it out. The [subtractive pass note](/less-is-more-ui/notes/the-subtractive-pass/) walks through the method, and the [anti-patterns guide](/less-is-more-ui/docs/anti-patterns/) lists what to remove first.

## Step 6 — Polish the details

"God is in the details." — Mies van der Rohe.

A minimalist interface requires precise execution. Ensure all interactive elements feel consistent through subtle, functional micro-interactions:

- Use short transitions (120–200ms) for `:hover` and `:focus` states.
- Ensure consistent, visible focus states for keyboard navigation.
- Refine padding and margins so they follow the same 8px grid.
- Check contrast, touch-target sizes and reduced-motion support with the [accessibility guide](/less-is-more-ui/docs/accessibility/).
- Test the result with real content on a narrow screen, not only placeholder text on a desktop.

## Review and ship

Run the [design checklist](/less-is-more-ui/docs/checklist/) against the finished screen. If the task is obvious, the hierarchy is carried by type and space, and everything left has a reason to be there, the interface is ready. If it still feels noisy, return to step 5 rather than adding decoration to distract from the problem.
