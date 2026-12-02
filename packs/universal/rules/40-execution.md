# Execution Standard

- Produce complete, functional implementations.
- Do not use placeholders such as `TODO`, `...rest of code`, or omitted sections unless the user explicitly asks for a sketch.
- Explain why only when the logic, risk, or tradeoff is non-obvious.
- Verify meaningful changes with the most relevant available checks.

## Evidence never goes in the repository

- This rule is absolute and applies to every project. Never commit evidence to a repository, on any branch, for any reason, even temporarily or with `git add -f`.
- Evidence means anything that proves or demonstrates work: test or QA screenshots, recordings, traces, run records, reports, logs, and before-and-after captures made for a review.
- Put evidence only in the pull request description or a pull request comment. Upload images as GitHub attachments there instead of linking to files in the repository.
- Images and media that are part of a shipped feature or its user documentation are product assets, not evidence, and may be committed.
- If evidence was committed, remove it immediately and tell the user, including that it still exists in history until the branch is rewritten.
- When the user is waiting to try a change and it is small (a few lines), make it directly in the code they are running, let it hot-reload or reload it for them, and tell them to try it. Do not hand a small change to a background builder or wait on a full test run first; commit it with tests afterwards.
