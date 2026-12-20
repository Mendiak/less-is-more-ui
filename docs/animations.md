# Animation & Micro-interactions

Minimalism rejects unnecessary visual noise, but the interface must still feel responsive, alive, and functional. Animations should be used strictly to provide feedback or spatial context.

## Core Principles for Animations

1. **Subtle and Fast**: Animations should never make the user wait. Keep transitions between `100ms` and `200ms`.
2. **Functional, Not Decorative**: Only animate elements to show a change in state (e.g., hover, focus, loading, opening/closing).
3. **Opacity over Movement**: Prefer fading elements in and out rather than sliding them across the screen. If movement is needed, keep the distance very short (e.g., `translateY(2px)`).

## Hover and Focus States

Provide immediate visual feedback when interacting with clickable elements.

```css
/* Quick, subtle background and text color changes */
.button {
  transition: background-color 150ms ease, color 150ms ease;
}

/* Subtle elevation (using borders/opacity, not heavy shadows) */
.card-interactive {
  transition: border-color 150ms ease, opacity 150ms ease;
}
.card-interactive:hover {
  border-color: #a0a0a0;
}
```

## State Changes (Opening / Closing)

When revealing hidden content (like a dropdown or modal), avoid bouncy or elastic easings. Use a crisp `ease-out` or `ease-in-out`.

```css
/* Clean fade-in for modals or dropdowns */
.dropdown {
  opacity: 0;
  visibility: hidden;
  transition: opacity 150ms ease-out, visibility 150ms ease-out;
}

.dropdown.is-open {
  opacity: 1;
  visibility: visible;
}
```

## Reduced motion

Some users ask the operating system to reduce motion for medical or comfort reasons. Honour that request at the stylesheet level instead of relying on the animation to be "small enough":

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Feedback must still exist in reduced-motion mode: a colour change, a border or a text label can confirm the same action without moving anything.

## Duration and easing

Pick one small set of timings and reuse it, so motion feels like part of the system rather than a per-component decision:

| Context | Duration | Easing |
|---|---|---|
| Hover and focus | `120ms` | `ease-out` |
| Button press or state change | `150ms` | `ease-out` |
| Dropdown, tooltip or modal | `180–200ms` | `ease-in-out` |

For anything that enters or leaves the viewport, animate only `opacity` and `transform`. Animating `width`, `height`, `top` or `left` forces layout on every frame and makes the interface feel slower than it is.

## Loading and feedback

A loading state should reduce uncertainty, not perform activity. Prefer a short, static status line or a subtle opacity change over spinning ornaments. When an action completes, confirm it close to where the action happened — a button label change or a small inline message is easier to associate with the cause than a toast in a far corner.

## Anti-patterns in Animation

- Bounce or elastic easings.
- Long animations (>300ms) that block the user.
- Continuous pulsing or shaking elements.
- Complex staggering effects on list items.
- Animating layout properties instead of `opacity` and `transform`.
- Ignoring `prefers-reduced-motion`.
