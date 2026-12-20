# Interface Design Checklist

Before finalising a UI, run this checklist on the screen in front of you. It is written for a single pass of review, not as an abstract score. If an item fails, fix that one thing and check the screen again.

## 1. Task and hierarchy

- Can you state the main task of this screen in one sentence?
- Is that task obvious within a few seconds of looking at the screen?
- Is there exactly one primary action in each view?
- Could any element be removed without losing meaning?
- Does the reading order match the order of importance?

## 2. Typography

- Does the type scale establish a clear difference between page title, section heading and body?
- Is the body text size comfortable on a phone, with a line length of roughly 60–75 characters on desktop?
- Are there at most two type families doing different jobs (for example one sans-serif and one mono)?
- Are line-heights tight for headings and loose for paragraphs?
- Is bold used for emphasis rather than decoration?
- Are micro-labels readable, or are they too small and too dim?

## 3. Layout and whitespace

- Is there enough whitespace around sections, headings and content blocks?
- Are related elements grouped by proximity rather than by boxes?
- Does every element align to the same grid or spacing scale?
- Are spacing values picked from the scale (8, 16, 24, 32…) rather than arbitrary numbers?
- On small screens, was secondary information removed or reordered instead of only shrunk?

## 4. Colour

- Is colour subtle, consistent and tied to meaning?
- Is there one accent colour used only for state and emphasis?
- Does every piece of text meet a 4.5:1 contrast ratio, and do non-text indicators meet 3:1?
- Does the interface still communicate state in dark mode and without relying on colour alone?

## 5. Components and icons

- Are decorative elements minimised or removed?
- Are icons strictly functional and geometric, with no icon next to text that already says the same thing?
- Does every interactive element look interactive, and does every static element avoid looking clickable?
- Are borders, shadows and containers doing real grouping work, or could a rule or whitespace do it?
- Are buttons and inputs using the same radius, height and typography everywhere?

## 6. Motion

- Does each animation confirm an action or explain a state change?
- Are transitions short (roughly 120–200ms) and free of bounce or elastic easing?
- Does the interface honour `prefers-reduced-motion`?

## 7. Accessibility

- Can the whole screen be reached and operated with a keyboard?
- Is the focus state visible and consistent?
- Are touch targets at least 44px tall on mobile?
- Does the HTML use real buttons, links, labels and landmarks instead of clickable `div`s?
- Are images given meaningful `alt` text, or an empty `alt` when decorative?

## How to use the result

If several items fail, do not redesign everything at once. Start with the first failing section: usually removing an element or fixing hierarchy solves more than one item at a time. The [subtractive pass](/less-is-more-ui/notes/the-subtractive-pass/) is a quick way to do that first removal, and the [anti-patterns guide](/less-is-more-ui/docs/anti-patterns/) lists the patterns most likely to cause failures.

If the interface feels crowded after the checklist, simplify it. If it looks empty but the task is clear, it is probably finished. For the reasoning behind each rule, read the [principles](/less-is-more-ui/docs/principles/) and the [design process](/less-is-more-ui/docs/process/).
