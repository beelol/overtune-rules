---
name: ultra-clear-reviewable-review
description: "Write a review of a PR, branch, or design that a reader with zero context understands on one read, with each finding as a short title / Why / Fix in plain words. Use when asked for a clear, concise, no-context, shareable, or reviewable review, or when a review needs to be understood by someone outside the work. Read-only unless the user asks to post it."
---

# Ultra-Clear Reviewable Review

Produce a review that someone who never saw the change can read once, understand, and act on. Clarity beats completeness of detail; correctness is never traded away.

## PR reviews use review-pr

For a GitHub PR, read and follow **review-pr** (../review-pr/SKILL.md). It owns intent confirmation, three independent passes, severity, the complete vertical packet per PR, explicit What / Why / Fix comments, revisions, and exact approved posting. Apply this skill's plain-language writing rules within that packet. Its section order and posting policy take precedence over the branch/design defaults below. Always include its private feature explainer outside the posting text, covering what the feature does and how it works for a reader with zero context. A verdict or summary of findings does not serve as that explainer.

The remaining structure, finding format, and self-check defaults apply to branch or design reviews without a GitHub PR. For a PR, check the review-pr packet instead.

## 1. Verify before writing

1. Read the PR title, body, full diff, and the code the diff calls into. For a local-only review, read the fetched branch; do not post anything.
2. Write down what the change **intends** to do and what it explicitly leaves for later. Judge it against that intent only.
3. Confirm every finding in the code: trace the path that triggers it and what breaks. Drop anything you cannot confirm, or mark it as unverified.
4. Check claims the author makes about safety (for example "all callers pass X") against the real callers.
5. Confirm the PR head right before citing lines or posting. If new commits landed, re-verify each finding at the new head.

## 2. Structure

Use this order. Omit a section when it has nothing in it.

1. **Feature explainer — for the reader.** Apply review-pr's feature-explainer contract to the branch or design: explain the purpose, previous/new behavior, and a concrete trigger → main system steps → result in everyday words. Define unfamiliar product concepts inline. Normally use 3–5 short sentences (about 60–100 words). Include it even with zero findings, without requiring a separate request. A design explains the proposed behavior and mechanism. State any material unknown rather than inventing it. Keep the explainer separate from the verdict and findings.
2. **One-line review verdict.** State the review outcome: merge blockers, suggestions, and rollout prerequisites. For example, "I found no confirmed merge blockers in reading-list search." Put direct questions to the author here, such as "Have you tried this with an empty list? If not, can you try?" Never list "not tested yet" as a finding; testing before merge is assumed.
3. **Problems.** Ordered by severity, most severe first. Explain necessary terms where they first appear in each finding.
4. **Notes.** Real concerns that are not defects in this change, such as data handling or cost.
5. **Follow-ups, not problems.** Gaps that exist only because the change does not try to do that yet. Never list these as problems.
6. **What's safe.** Only when the reader would otherwise worry. One or two lines naming the specific behavior found safe.

The review ends after its substantive content. Omit a separate glossary and routine process footer: test totals, checks not rerun, head hashes or recheck status, and posting status. Still perform verification and head checks. Keep evidence supporting a finding inside that finding; qualify a verdict when missing evidence materially limits it.

## 3. Finding format

Each finding has a short plain-language title, one **Why** sentence, and one **Fix** sentence. Aim for 40–70 words including the title and evidence. The title carries what goes wrong; do not repeat it in separate What or Context sections.

```markdown
**[suggestion] Say when a book could not be saved.**

**Why:** The page shows "Saved" before the server answers, so a reader never learns that a book was not saved.

**Fix:** Show "Saved" only after the server confirms it, and show an error with a retry button otherwise. [Code](path:line)
```

- **Title:** Name the affected behavior or corrective action so someone who never saw the PR understands it.
- **Why:** Name the concrete consequence and the behavior causing it; include the trigger when needed to understand the failure.
- **Fix:** Give the smallest correction, with required regression coverage when behavior changes. Preserve essential limits such as once per request or only for signed-in users.
- Label each finding `[blocker]`, `[suggestion]`, or `[question]` accurately. Include nonblocking improvements only when the requested scope covers them; a direct label needs no repeated “Not a blocker” footer.
- Use accurate verbs: hiding a book from a list does not delete it.
- Link the exact path and tight line range at the current PR head after the explanation. The finding must make sense without opening its link.
- Keep implementation names in Fix when possible; preserve details needed for correctness, including scope, ownership, and freshness checks.
- Drop findings without a concrete consequence. For unresolved ambiguities, give the relevant context and ask a direct question instead of asserting an unverified defect.

## 4. Writing rules

- Use everyday words. Explain any necessary technical term the first time it appears.
- One idea per sentence. Subject, verb, object. No clause chains and no em dashes.
- Explain the verified feature in your own words. Replace vague claims such as “improves reliability” with the concrete behavior and mechanism. Cut hedging filler and praise.
- Do not drop a fact to make a sentence shorter. Tighten wording, not content.
- Target 200–300 words for the explainer and review together; use fewer when sufficient. Keep Why and Fix to one short sentence each. Preserve concrete impact and recovery requirements; cut repeated context and low-severity items first.

## 5. Self-check before sending

- Can a reader with zero context explain what the feature does and how it works after reading the opening explainer, without opening a link?
- Does the explainer describe the feature, with the verdict and findings kept separate?
- Is the full review concise (normally 200–300 words or fewer), without repeated context?
- Could someone who never saw the PR explain each finding back in their own words?
- Are necessary technical terms explained where they first appear, with no separate glossary?
- Does the review end without a routine process footer?
- Does any problem criticize something the change does not try to do? Move it to "Follow-ups, not problems".
- Is every finding confirmed in code, or clearly marked as unverified?
- Does each finding have a short title, one Why, and one Fix, without repeated context?

## 6. Posting

For any GitHub posting, use **review-pr**: show the complete per-PR packet in chat, obtain agreement to that exact text, check freshness, and post only the approved body/comments verbatim. Branch/design drafts remain in chat unless the user specifies another destination.

## Boundaries

- Do not edit code, commit, or push under this skill. Post only when the user asks.
- To act on existing feedback, use address-pr-review.
