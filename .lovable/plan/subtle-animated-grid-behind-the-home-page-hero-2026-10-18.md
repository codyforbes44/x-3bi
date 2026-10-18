# Subtle animated grid behind the home page hero

## What visitors will see
- The grid lines drift slowly and steadily on a diagonal, so the background feels alive without pulling attention from the headline.
- A soft cyan glow sweeps slowly across the grid, as if a light is passing over it.
- The grid fades out toward the edges and bottom, so it blends into the page instead of ending in a hard line.
- For visitors whose device is set to reduce motion, the grid stays still.
- It works the same on phones and desktops, and it won't slow the page down.

## Technical details
- `src/styles.css`: add `@keyframes grid-drift` (moves background-position by 64px, so the loop is seamless, over about 24s, linear, infinite) and `@keyframes grid-sweep` (moves a radial cyan highlight across the grid over about 9s, ease-in-out, alternating).
- New utility `grid-bg-animated`: the existing grid, the drift animation, and a radial `mask-image` fade.
- New utility `grid-sweep`: a mask that shows grid lines lit up in the primary color only under the moving highlight.
- Animate only background-position and opacity; add `will-change`; wrap both in `@media (prefers-reduced-motion: reduce) { animation: none }`.
- `src/routes/index.tsx`: give the hero grid div the new utility class, and add a second, sibling layer for the sweep. Both use `pointer-events-none` and `aria-hidden`.
- Check it with Playwright screenshots on desktop and at 393px wide.
