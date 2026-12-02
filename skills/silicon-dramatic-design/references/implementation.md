# Visual language and technical patterns

## Art direction

Use the contrast between a dark, tactile presentation stage and calm editorial
space. Near-black charcoal with subtle carbon/metal texture gives depth; warm white
and generous negative space let the offer breathe. Pick one restrained accent that
belongs to the brand. The composition, not a dense card grid, should carry the page.

The signature object should explain or evoke this subject: an engineered form,
folded material, precise diagram, or original abstract scene. It must not imply a
product screenshot, customer result, or capability that does not exist. Preserve
brand marks in retrofits. Use small original SVGs or optimized images when they can
create the depth; WebGL, video, and continuous shaders require a specific benefit.
Keep decorative art `aria-hidden`, noninteractive, and out of the text's hit area.

Set a clear typographic hierarchy: one dominant headline, crisp section titles,
comfortable body text, and sparing micro-labels. Use fluid size and spacing, bounded
line lengths, and tracking relative to font size. For example:

```css
.stage-title {
  font-size: clamp(2.75rem, 6.4vw, 6.5rem);
  line-height: 1.02;
  letter-spacing: -.045em;
  max-inline-size: 17ch;
  text-wrap: balance;
}
.editorial { padding-block: clamp(4rem, 10vw, 9rem); }
.body-copy { max-inline-size: 62ch; line-height: 1.7; }
```

These values are starting points, not a fixed template. Fit existing long headlines
and real legal copy. Alternate scale, asymmetry, and breathing room according to the
content. Dense service catalogs may still need cards or rails; preserve keyboard
scrolling and a visible affordance. Keep commercial details near their claims.

## Implementation choices

### Choose alignment and explain the offer

Center alignment is a useful option, not a rule or a mistake. It can suit a short
launch headline, recognizable product artwork, and one primary action. Left/start
alignment generally supports scanning longer explanations, service offers, pricing
conditions, and multiple related actions. Follow the user's choice; ask a short
left-versus-center question when unspecified and materially consequential. Alignment
may vary by section. Keep body paragraphs readable rather than centering the page.

Separate the visual language from the content strategy. A service needs to
explain what happens and why it matters; a dramatic object does not replace that
explanation. If the target already has an informative demo, pair that with
the hero copy before inventing new imagery. Keep demo text and qualifiers intact.
Move or reuse the component once, rather than duplicating content or showing fake
customer results. Preserve the original comparison layout when one is requested.

### Full-height means viewport-aware, not a large pixel value

For a header in normal flow (including a sticky header), the hero fills the viewport
remaining below it. For an overlay header, fill the viewport and reserve its occupied
space inside the hero. Choose deliberately; do not subtract the header twice.
Prefer `dvh` when the hero should track browser-chrome changes; `svh` is a stable
mobile alternative. Keep `vh` as an older-browser fallback. Use a **minimum** height
with intrinsic content, never a fixed height plus clipped overflow.

```css
.hero {
  box-sizing: border-box;
  min-block-size: max(0px, calc(100vh - var(--header-height, 5rem)));
  min-block-size: max(0px, calc(100svh - var(--header-height, 5rem)));
  min-block-size: max(0px, calc(100dvh - var(--header-height, 5rem)));
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(1.5rem, 4vw, 4rem);
  padding: clamp(2rem, 5svh, 4rem) clamp(1.5rem, 5vw, 5rem);
}
.hero[data-align="left"] { text-align: start; }
.hero[data-align="center"] { grid-template-columns: minmax(0, 1fr); text-align: center; }
.hero[data-align="center"] .hero-copy { margin-inline: auto; }
.hero-copy, .hero-demo { min-inline-size: 0; }
@media (max-width: 60rem) {
  .hero { grid-template-columns: minmax(0, 1fr); }
}
```

Adapt the breakpoint and typography to actual copy. Keep CTAs and terms in normal
flow. A real demo belongs in the grid and can stack below the copy; an absolutely
positioned illustration must have reserved space and cannot cover the text.
When content exceeds one screen, allow vertical growth. A 320px phone or zoomed
browser must not lose copy in order to match a tall desktop screenshot.

Use the project's measured header token if available. Otherwise observe the
header's border-box height with `ResizeObserver`, update `--header-height`, and
disconnect on component unmount. Handle wrapping, fonts, orientation, and resize;
do not measure only once. `offsetHeight` provides CSS layout pixels, avoiding
double-counting transforms/CSS zoom from `getBoundingClientRect`. Keep a reasonable
CSS fallback for no JavaScript/unsupported observers. In a framework, use its
lifecycle rather than leaving global observers/listeners behind. This measurement
must not modify content, routes, or the original comparison's styles.

For retrofits, reuse the repository's design system and framework, then add the
smallest scoped extension. Map colors to semantic tokens and section surfaces.
Preserve light/dark behavior if the app already offers it. Avoid global overrides
that break unrelated routes, dialogs, embedded forms, or meaningful SVG colors.
Keep the decorative layer independent of content and event handlers. Comparison
mode should be removable without rebuilding business logic.

For new buildless sites, use semantic HTML, a stylesheet, SVG assets, and a deferred
module. Use native buttons, anchors, details, and dialog where appropriate. Don't
add React for a hover effect, HTMX without a server action, or Tailwind solely to
produce this palette. Use local/system or already licensed fonts; avoid an extra
font family unless it materially improves the identity.

## Motion vocabulary

Choose a few purposeful effects: a slow material entrance, a restrained section
reveal, and an explicit user-controlled transformation. Use opacity and transform;
avoid animating layout, enormous blur layers, or continuous scroll handlers. Native
scrolling remains native. A section reveal should complete once and unregister its
observer. A transform must not change what the user can click or make text illegible.

Show the complete static layout first. Add animation capability classes only after
successful initialization. If IntersectionObserver is unavailable, leave everything
visible. In React, disconnect observers and remove listeners in effect cleanup.
Initialize reduced-motion state before starting effects and handle preference changes.

```css
.silicon-object { transform-origin: 50% 70%; }
@media (prefers-reduced-motion: no-preference) {
  .silicon-object { animation: material-arrive 1.2s cubic-bezier(.2,.7,.2,1) both; }
}
@keyframes material-arrive {
  from { opacity: 0; transform: translateY(24px) rotateX(8deg); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .silicon-object, .silicon-reveal {
    animation: none; transition: none; opacity: 1; transform: none;
  }
}
```

Scope equivalent rules to **all** added moving elements. Do not indiscriminately
disable functional progress indicators. Avoid infinite decorative movement by
default; if it adds value, pause it offscreen and when the document is hidden, and
provide a working pause control. Respect reduced motion even without JavaScript.
Keep perspective modest, pointer effects optional, and touch fully functional.

## Responsive and accessible structure

Design at 320–390px as deliberately as at desktop. Allow the header to wrap or use
the existing accessible mobile menu. Remove decorative complexity before reducing
copy size. Do not set a fixed hero height that clips translated or zoomed content.
Use `min-height`, normal flow, intrinsic image dimensions, and contained decoration.
Test 200% zoom, narrow widths, and long text. Keep every action discoverable.

Use proper heading order and landmarks, visible focus with sufficient contrast,
roughly 44–48px touch targets, and semantic state (`aria-expanded`, `aria-pressed`,
labels). Native dialogs still need an accessible title, Escape/close handling,
background scroll behavior, and focus restoration. Distinguish disabled, active,
hover, and focus without color alone. Verify text contrast (4.5:1 body, 3:1 large)
and UI/focus contrast (3:1); translucency must be assessed on its actual background.

## Performance guardrails

Record the baseline and a budget before adding assets. For a new simple landing
page, aim for ≤500 KB initial compressed transfer, ≤30 KB added JavaScript, one
font family, and no continuous rendering loop. These are starting budgets, not
permission to drop required content. In a retrofit, target ≤100 KB added transfer
and zero new runtime dependencies for a styling layer; explain any justified excess.
Reuse assets, reserve their geometry, and lazy-load below-fold imagery. No routine
`will-change` on every section. Inspect layout shifts and slow interactions; use
measured LCP/CLS/INP or lab traces when available, and clearly label lab conditions.
