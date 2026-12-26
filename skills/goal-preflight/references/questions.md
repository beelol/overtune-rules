# Question file

Use a private directory with one `questions.json` per goal. Keep its location
stable for browser autosave. Choose a distinct goal slug for each review.

```json
{
  "goal": "reading-list",
  "title": "Reading list",
  "questions": [
    {
      "id": "LIST-01",
      "topic": "Ordering",
      "context": "Two books have the same title.",
      "question": "Should the oldest entry appear first in a tie?",
      "yes": "Sort equal titles by creation order.",
      "no": "Sort ties by author, missing authors last, then by creation order."
    }
  ]
}
```

- Use stable IDs such as `LIST-01`. Never recycle one for a new decision.
- Show one realistic situation and one yes/no question. State both outcomes.
  Optional strings: `kind` (e.g. `Default` or `Conflict`), `code`, `source` and
  `detail`. Text is inert. Inline backticks mark code.
- Add `"followUp": "no"` if rejection needs another choice. Use `"yes"` for
  the reverse. A comment never counts as a choice by itself.
- The checker binds each answer to the goal slug and all fields of its question.
  Reordering is fine. Changed text needs a new choice. Import rejects stale or
  unknown IDs. A linked file retains retired rows outside the active scope.
- With `--repo`, choose the project root's `decisions.local.json`. Only the
  selected file receives edits. Wait for the saved status before closing.
  A new browser or a revoked permission can require another grant.
- Without browser file access, edit `choice` (`yes`, `no`, `comment` or an
  empty string) and `comment` directly in that file. Leave IDs, questions
  and revisions intact. Close other editors before resuming the page.
- Browser drafts, files and optional backups are unencrypted. Use a trusted
  browser and keep private files untracked.
