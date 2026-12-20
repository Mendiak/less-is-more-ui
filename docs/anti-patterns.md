# UI Anti Patterns

Avoid the following patterns unless absolutely necessary. Each one adds something the user has to read past before reaching the content or completing the task.

## Excessive decoration

Avoid:

- heavy gradients
- excessive shadows
- glassmorphism
- neumorphism

Decoration that imitates physical depth — soft shadows, frosted glass, extruded edges — promises a material that does not exist on screen. It also ages quickly: the interface starts to look dated before the content does. A flat surface with a clear typographic hierarchy is both calmer and more durable.

## Visual clutter

Avoid:

- too many cards
- **Decorative icons:** Adding icons just to "fill" space or make it look "modern".
- **Redundant icons:** Using an icon when the text is already clear (e.g., an icon of a home next to the word "Home" in a simple navbar).
- multiple accent colors
- decorative elements without purpose

Every card, badge and icon competes with the actual content for attention. When everything is framed, nothing stands out. Group information with spacing and alignment first; add a border or container only if the grouping still fails without it.

## Overcomplicated layouts

Avoid:

- deeply nested containers
- crowded dashboards
- too many UI sections

Each extra wrapper adds alignment rules, breakpoints and edge cases. Flatten the structure until the page is a small number of meaningful regions. Prefer calm and simple layouts.

## Competing hierarchy

Avoid:

- two or more primary buttons in the same view
- every heading set at the same size or weight
- colour used for decoration rather than state

If two actions are equally prominent, the user has to decide which one is primary. Choose one primary action, make the rest secondary, and let the type scale establish the reading order. Colour should confirm state and meaning, not decorate — see [colour as signal](/less-is-more-ui/notes/color-as-signal/).

## Motion without purpose

Avoid:

- bouncy or elastic easings
- animations longer than `300ms`
- elements that pulse, shake or float to attract attention
- complex staggering on lists

Animation is feedback. If it does not confirm an action or explain where something came from, it is noise. The [animation guide](/less-is-more-ui/docs/animations/) covers usable durations and reduced-motion support.

## What to do instead

When a screen feels noisy, do not restyle it. Run the [subtractive pass](/less-is-more-ui/notes/the-subtractive-pass/): identify each element that does not serve the task, remove it, and then restore hierarchy with [typography](/less-is-more-ui/docs/typography/) and space. Measure the result against the [principles](/less-is-more-ui/docs/principles/) and the [accessibility rules](/less-is-more-ui/docs/accessibility/): if the screen is clearer and every requirement is still met, the removed elements were never carrying meaning.
