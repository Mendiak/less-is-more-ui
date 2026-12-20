# Reductive Responsive Design

In a minimalist design system, responsive design is not about stacking everything in a single column on small screens. It is about **reduction**.

## The Philosophy of Reduction

When the screen gets smaller, do not just make elements smaller or pile them up. Ask: **What can be hidden? What is secondary?**

1. **Prioritize Content**: The main task must remain perfectly clear. Secondary actions or meta-information can be tucked away.
2. **Avoid Clutter**: A crowded mobile screen is stressful. Maintain generous whitespace, even on mobile.

## Implementation Strategies

### 1. Hide Secondary Information
On smaller screens, consider hiding non-essential text labels, dates, or secondary stats, keeping only the primary data.

```css
.meta-info {
  display: block; /* Desktop */
}

@media (max-width: 768px) {
  .meta-info {
    display: none; /* Hide on mobile to maintain clean UI */
  }
}
```

### 2. Simplify Navigation
Instead of a hamburger menu that reveals a massive list of links, prioritize the 2-3 most important actions. Move the rest to a dedicated "Settings" or "More" view.

### 3. Maintain Touch Targets
Even if the screen is small, buttons and inputs must remain large enough for touch (minimum `44px` or `48px` tall). Do not shrink the padding inside interactive elements.

```css
.button {
  padding: 12px 24px; /* Ensure sufficient height for touch */
  width: 100%; /* Often full width on mobile for easier tapping */
}

@media (min-width: 768px) {
  .button {
    width: auto; /* Fit content on desktop */
  }
}
```

### 4. Fluid Typography

Use fluid typography or step down font sizes cleanly so headings don't overwhelm the screen, but maintain strong contrast in font weights to preserve hierarchy.

```css
h1 {
  font-size: clamp(1.75rem, 5vw + 0.5rem, 3.25rem);
  line-height: 1.1;
}
```

`clamp()` keeps the type scale continuous between a minimum and a maximum, so there is no breakpoint at which a headline suddenly jumps in size. Use the same idea for section spacing when generous whitespace would otherwise crowd a phone screen.

## Breakpoints are a last resort

Start from the narrowest layout and add content back as space becomes available. A small set of breakpoints is enough for most sites: roughly `640px`, `768px` and `1024px`. If a component needs a breakpoint of its own, that is usually a sign it contains too many elements or too much secondary information.

When a breakpoint is reached, prefer changing layout direction and column count over scaling everything down. Text should remain at a comfortable reading size on a phone; if a line no longer fits, remove content from the line rather than shrinking the type.

## Content priority test

Before adding responsive rules to a screen, answer three questions:

1. What is the one task this screen exists for?
2. Which elements are required to complete it on a phone?
3. What can be moved to a separate view, collapsed, or removed entirely?

If the answers are unclear, the desktop layout is probably carrying the same ambiguity. Fix the content hierarchy first, then let the grid adapt. See the [grid guide](/less-is-more-ui/docs/grid/) for column structure and the [accessibility rules](/less-is-more-ui/docs/accessibility/) for minimum touch-target sizes.
