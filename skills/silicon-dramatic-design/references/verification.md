# Verification and handoff

Use one local server for both original and comparison when possible. Record its
command, port, session/PID, and ownership. Check before starting another. Run only
one browser test instance and one build at a time; use existing installed tooling.

Check at least desktop, tablet, 390px, and 320px widths, plus 200% zoom. Capture
representative before/after and full-page screenshots. Review actual pixels for
clipped copy, missing sections, empty gaps, decoration colliding with content,
contrast, mobile navigation, and focus. Intentional rails may scroll; the document
must not overflow horizontally. Check portrait and a short landscape viewport.

For a full-screen hero, measure the actual header plus hero against the viewport
at both short and tall desktop heights. When the content fits, the next section
should start at the viewport boundary (allow a small rounding tolerance), not at a
fixed oversized height. On phones, changing viewport height/orientation should
update the minimum. Verify expanded content, wrapped navigation, and 200% zoom can
make the hero taller without clipping, overlapping the demo, or losing CTAs/terms.
State whether browser chrome/zoom were physically tested or only emulated.
Check the chosen alignment at each breakpoint; paragraphs elsewhere should not
inherit centering accidentally. If an existing demo moves to the hero, verify all
its exact text remains once and assess the new reading order. Compare normalized
text multisets for this intentional reorder, retaining strict links/forms/metadata
checks and documenting which component moved; do not silently ignore missing text.

Exercise keyboard-only navigation, mobile menu, disclosure, dialog Escape and focus
return, primary actions, theme and all new controls. Test forms' labels, validation,
and states safely; preserve action URLs and handlers. Do not send real messages,
create leads, or trigger purchases as a side effect of visual QA.

Emulate `prefers-reduced-motion: reduce` **before load**, then change it live and
verify newly introduced animations stop while all content remains accessible.
Test a manual motion control separately if present. Check no-JavaScript fallback
and asset/network failure where relevant. Capture console errors and broken assets.

For retrofits, compare baseline and after semantic inventories at matching states,
source content hashes, metadata, links, form contracts, and original tests. The
included inventory script is a starting point, not an exhaustive accessibility or
behavior audit. Do not report a pass if differences were merely filtered away.

Run syntax/type checks and the repository's relevant content/interaction tests.
Measure added CSS/JS/asset bytes against the chosen budget. A local response time
is not a production performance score; report any unmeasured metrics explicitly.

The handoff should make these separate facts clear:

- What was built, which source and routes were preserved, and where to compare it.
- Content parity result, visual/function checks, screenshot locations, and actual
  reduced-motion test method.
- Payload/resource cost, server retained for preview, safe cleanup, and blockers.
- Deployment state. A local example stays local unless publication was requested.
