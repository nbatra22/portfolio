# Scroll microinteractions and contour cursor trail

## Intent

Make the home page feel finished and professional as you scroll, with small,
quiet motion that stays inside the Night/Bone biomimicry system (no glows,
gradients or shadows; one moss accent; line art; square corners).

## Goals

- Quiet reveals as each project screen comes into view.
- A thin progress line showing how far down the home page you are.
- A cursor trail in the spirit of khyatitrehan.com, redrawn as contour lines.

## Non-goals and anti-goals

- No parallax or drifting marks. Navya said the page was already busy.
- Nothing that replays every time you scroll back up.
- Nothing that blocks clicks, slows scrolling or shifts the layout.
- A failure even if it works: motion that reads as flashy or "template".

## Approaches

1. **Chosen: framer-motion for reveals and progress, a canvas for the trail.**
   framer-motion is already a dependency (`whileInView`, `useScroll`). A single
   fixed canvas, which ignores the pointer, draws the trail cheaply at 60fps.
2. Hand-rolled IntersectionObserver with CSS classes, and an SVG path trail.
   No new dependency either, but it duplicates what framer-motion gives, and
   rewriting SVG paths every frame is heavier than canvas.
3. A scroll animation library (GSAP and similar). A new dependency for little
   gain. Ruled out.

## Design

**Reveals** (home page, desktop and mobile):
- Text only. Navya tried photo and fragment entrances and asked to drop them:
  images are simply there.
- Caption: title then tagline fade up 12px, 0.6s.
- Tags: fade in one after another, 50ms apart, just after the title.
- Each element animates once (`viewport: { once: true }`) when about 20% of it
  is on screen. The first screen animates on load.

**Progress line:**
- 1px moss line along the bottom edge of the nav, `scaleX` tied to page scroll
  progress, origin left.
- Home page only.

**Contour trail:**
- Fixed full-window canvas, `pointer-events: none`, above content and below the nav.
- Keeps the last ~24 pointer positions, smoothed. Draws three hairline paths
  (1px, ink colour) offset to either side along the path's normal, about 6px
  apart, like contour lines.
- Older points fade out and drop from the tail. When the pointer stops, the
  trail shrinks to nothing within about 0.6s.
- Reads `--ink` so it follows the theme. Mounted on every page.

**Everywhere:**
- Off for `prefers-reduced-motion`: no reveals (content shown as is), no
  trail. The progress line still shows position but updates without easing.
- Trail off on touch and coarse pointers (`(hover: hover) and (pointer: fine)` only).

## Left to the builder

Exact easing curves, the trail's opacity ramp and smoothing, and the reveal
thresholds, tuned by eye in screenshots.
