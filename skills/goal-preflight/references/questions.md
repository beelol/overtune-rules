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
  unknown IDs. Export a backup before retiring or merging entries.
- Browser drafts and exports are unencrypted. Export before moving the page,
  clearing browser data or handing off. Use only a trusted local browser.
