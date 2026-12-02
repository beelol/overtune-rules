# Retrofit without content drift

## Freeze the baseline

Record the chosen source, revision/date, route scope, and dirty state. Resolve which
version is current using the repository and deployed page when relevant. Copying a
stale branch is not content preservation. Keep an isolated copy/worktree for a
comparison; never reset the user's work. Avoid copying secrets and dependency trees.

Inventory each in-scope route and important UI state:

- Exact visible copy, headings, captions, alt text, legal text, claims, pricing,
  eligibility, payment triggers, qualifiers, contact details, and availability.
- Link label and raw destination pairs (including query/hash, target, download,
  tracking parameters), navigation, anchors, and external destinations.
- Form action/method, field names/types/defaults, labels, required and validation
  rules, consent language, errors, submit/loading/success states, and handlers.
- Page title, description, canonical, robots, Open Graph, JSON-LD, structured offer
  values, social cards, and meaningful accessible names.
- Existing interactive states: mobile navigation, disclosures, dialogs, theme,
  filters, booking, checkout, validation, analytics/consent, and keyboard journeys.

Keep content modules and handlers byte-for-byte when feasible. Record their hashes
before editing. Capture rendered inventories using `scripts/semantic-inventory.js`
and original screenshots at matching viewports. Expand menus/disclosures and capture
additional states; a default DOM snapshot misses conditional content. Do not export
private form values or customer data into evidence.

## Change the presentation

Prefer a scoped stylesheet, design tokens, layout classes, and original decorative
assets over rebuilding the app. Preserve route boundaries, content bindings,
component contracts, and action destinations. Do not substitute a dead button or
status dialog for an existing working form, booking flow, or purchase action.

Restructure layouts and adjust line breaks without rewriting text. Reordering
sections is acceptable only if meaning, reading order, accessibility, and visibility
remain intact. Never move important terms into a tooltip, collapsed section, or
offscreen carousel simply to clear the hero. Make long copy look intentional.
Decorative assets may change, but keep informative assets and their meaning.

If content needs alteration, prepare an exact old/new diff and the reason, then ask
for approval before applying it. Continue independent styling work while waiting.
Reusing an existing statement does not newly verify that claim; distinguish parity
from fact checking and do not silently "correct" the user's offer.

## Check parity

Compare inventories, not just word counts. All baseline text and link pairs must
remain, including repeated CTAs. Compare forms, metadata, accessible names, and
state contracts separately. If text order changes intentionally, compare exact
normalized text multisets plus a human reading-order review; do not use substring
presence alone. Ignore only documented presentation-only differences, never an
entire failing category. Exclude an isolated comparison toolbar by its dedicated
`data-design-preview` marker, not a broad header/footer exclusion.

Run existing content/route/interaction tests. Exercise native validation and success
or failure with test doubles or a test environment; do not create real leads,
bookings, payments, or messages just to test a design. Compare before/after screenshots
for visibility and hierarchy: identical DOM can still hide terms with CSS.

Every unexplained mismatch is unfinished work. Report routes and states not checked.
A clean source diff plus identical rendered inventories provides stronger assurance
than either alone, but neither is a guarantee about every future content change.
