---
name: silicon-dramatic-design
description: Design and implement dramatic, minimal websites with dark material stages, clean editorial sections, original spatial artwork, and restrained motion. Use for a new site in this visual direction or a content-preserving retrofit of an existing site. Not a copywriting or product-repositioning workflow.
---

# Silicon Dramatic Design

Build a working experience, not just a mood board. The visual language is a
near-black material stage, oversized precise type, an original dimensional object
made for the subject, spacious light sections, and deliberate movement. Apply these
principles to the site's own subject, content and structure; never borrow another
site's logo, imagery, copy or section count.

## Establish the contract

Read the project instructions, relevant routes, content sources, assets, components,
and package scripts. Identify the audience, actual offer, primary action, supported
claims, and requested scope. Inspect existing work and dirty files before choosing
an isolated comparison or editing the requested checkout. A service must remain a
service; attractive dashboard artwork does not turn it into a software platform.

- **Retrofit:** read [retrofit.md](references/retrofit.md) before editing. Preserve
  all existing copy, claims, prices, qualifiers, links, forms, metadata, and behavior
  within the agreed scope. Request approval for a concrete content diff before
  applying it, unless that exact change is already authorized. Never shorten an
  offer, delete a caveat, or invent a promise to make the composition easier.
- **New site:** derive content from the approved brief and sources. Label concept
  details honestly. Ask only for missing facts that materially affect the offer;
  do not invent testimonials, performance figures, scarcity, dates, or integrations.

State the intended visual direction and which content stays authoritative. For a
comparison, keep the original accessible, isolate changes, and do not publish or
replace production unless asked. Confirm contradictory source versions rather than
silently combining their offers.

## Compose and implement

Read [implementation.md](references/implementation.md) for the design and coding
patterns. Use the existing stack in retrofits. For a new presentation site, prefer
buildless HTML/CSS and small native JavaScript unless routing or data warrants more.
Tailwind, HTMX, React, or a motion library are options, not part of the aesthetic.

Choose hero alignment explicitly: left/start for explanatory service offers and
longer copy; center can work for a short, dramatic headline, recognizable product,
and simple action. Honor a specified preference. When neither is specified and the
choice materially affects the experience, ask one focused left-or-center question.
Do not globally center body copy or turn service explanations into cryptic launch
copy. Pair an unfamiliar service with an existing truthful demo when useful.
Visual drama and content strategy are separate decisions.

For a full-screen hero, use a viewport-aware minimum height accounting for the
actual header and mobile browser chrome. Let content grow at small sizes and zoom;
never clip text or remove qualifiers to force a one-screen composition. Follow the
full-height and alignment patterns in the implementation reference.

Choose one signature visual idea and a small motion vocabulary. Deliver original
assets, real interactions, responsive styles, accessible semantics, and graceful
static fallbacks. Keep content visible without animation. Reuse one preview server
and avoid dependency installs or parallel builds merely to restyle a page.

## Prove the result

Read [verification.md](references/verification.md) before handoff. Verify content
parity and real behavior as well as screenshots. Use the included
[semantic inventory script](scripts/semantic-inventory.js) in an available browser
evaluation tool to compare rendered original and retrofit states; it is read-only
and neither visits links nor submits forms. Adapt it for shadow DOM or other
application-specific content rather than claiming coverage it cannot provide.

Return preview and source locations, before/after screenshots, content and function
verification, motion/performance findings, and remaining limitations. Report the
actual scope: a homepage example does not prove a complete multi-route retrofit.
Retain only the one server needed for the requested preview, with cleanup details;
stop task-owned test browsers and temporary processes. Do not claim production
behavior from a local screenshot or a manual motion toggle from OS emulation.
