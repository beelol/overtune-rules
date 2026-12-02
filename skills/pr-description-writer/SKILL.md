---
name: pr-description-writer
description: Write new pull request descriptions, rewrite entire existing descriptions, or make scoped updates to titles and bodies. Use for standalone drafts, PR rewrites, opening PRs, and changes to code or evidence.
---

# PR Description Writer

Write for a reviewer with no prior context. Explain what the product does, what changed, and what proves it. Follow the user's instructions, repository rules, and required PR template before these defaults.

## Supported uses

Use this skill to create a new description, rewrite an entire existing description, or make a requested scoped edit. For a full rewrite, rebuild the description around the current change while retaining accurate evidence, material limits, and required template content. For a scoped edit, preserve the rest of the description. When opening a PR, use this skill before publication if the current title and body have not already been prepared with it.

## Inspect before writing

1. Read repository instructions, the PR template, the relevant ticket, and the existing PR body when one exists.
2. Compare the changed branch with the PR's actual base. Exclude inherited commits and identify the behavior this PR changes.
3. Collect direct evidence for each important claim. Record the run or deployment link, result, and revision it exercised.
4. Separate general product requirements from values chosen for a test. A fixed page size or sort order in one test is not automatically a requirement for every list.

## Write the description

- Start with one or two plain sentences explaining what the affected feature is for, who uses its output, and how this change improves it.
- Use `### What`, `### Why`, `### How`, `### Evidence`, and `### How to review`. Preserve mandatory template sections and acceptance checkboxes.
- Keep How to review to one short sentence on one source line naming where to start and the main behavior to check. Leave implementation details and validation results in their existing sections.
- Put the changed behavior under What, the concrete failure or need under Why, and only the necessary mechanics under How.
- Under Why, explain what makes the change necessary instead of restating a rule with “must” or “needs.” When a ticket supplies the requirement, name and link the ticket and summarize the relevant acceptance criterion in the sentence. When the reason comes from an observed failure or an engineering decision, state that source and its concrete consequence instead. Verify the source before attributing a requirement, and use quotation marks only for exact wording you have read.
- Do not add Tests or Verification sections unless a required repository template calls for them.
- Write each key point in complete sentences that preserve the context needed to understand it. Use a second sentence when needed to explain the reason or source, keeping the entire bullet on one source line without manual line breaks. Use at most four bullets per section. Avoid nested bullets, semicolons, em dashes, and unexplained code terms.
- Make every point understandable on its own. Name the feature, user action, or data change instead of writing contextless phrases such as “the updated state.”
- Follow the repository's title format. Link relevant tickets in the body. Put ticket IDs in the title only when the repository or user requires them.
- State material tradeoffs, including whether the change affects how people or agents find, read, or use the output.
- State material limits near the claim they qualify. Do not turn a test setup detail into a general acceptance criterion.
- Include screenshots or diagrams when they help reviewers understand the change.

## Evidence

- Evidence is observed product behavior, such as a live or preview run, saved read-back, screenshot, trace, diagnostic log, or direct before-and-after reproduction. Link to the exact result when possible.
- A completed step, dry run, simulation, or model score alone does not prove a data change succeeded. For a write claim, show the saved record or a linked read-back that compares the requested values.
- Automated tests, typechecks, lint, formatting, and plans are development checks. Do not substitute them for product evidence in this section.
- If no product evidence exists yet, put exactly `- [Pending]` under `### Evidence`. Replace it when evidence is collected.
- Tie evidence to the revision being reviewed. If the preview ran an older revision, label it as older or repeat the proof on the final head before claiming that head passed.
- Say plainly when a claim has only automated coverage, such as an offline fallback that was never exercised without a network connection.

## Example shape

```markdown
<Product behavior and outcome in one or two sentences.>

### What

- <One specific behavior change.>

### Why

- <The verified requirement or observed failure that makes this change necessary, with its source and concrete impact.>

### How

- <One necessary implementation fact.>

### Evidence

- [Pending]

### How to review

<One short sentence naming where to start and the main behavior to check.>

Related: [ABC-123](https://linear.app/example/issue/ABC-123)
```

## Final check

Read every point without the ticket or conversation. Check that each Why point explains why the change is needed and identifies the source of any stated requirement. Confirm the title follows local rules, links resolve, claims match the code and evidence, and the Evidence section contains either observed results or `[Pending]`. After publishing or editing a PR, read the saved title, body, base, and head back from GitHub.
