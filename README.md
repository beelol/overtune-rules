# Overtune Rules

Rules and skills for AI coding agents such as Codex, Claude Code and Cursor.

Overtune (`ovrt`) is a command-line tool that copies these rules into a project's agent instruction files. It is not publicly available yet. Everything here also works without it: the sections below say how.

## Layout

```text
packs/universal/
  manifest.toml
  rules/
  templates/
skills/
knowledge/
AGENTS.md
sync.sh
```

- `packs/universal/rules/` contains modular rule files.
- `packs/universal/templates/` contains target wrappers rendered by `ovrt`.
- `AGENTS.md` is all the rules in one file, generated from `packs/universal/rules/`, for tools that read a single root file.
- `skills/` contains reusable skills, registered in `skills/manifest.toml`.
- `knowledge/` holds short notes on the standards behind the rules.
- `sync.sh` runs `ovrt sync`, for projects that still call the script.

## Usage

`AGENTS.md` works on its own: copy it into a project, or point a tool that reads `AGENTS.md` at it.

With `ovrt` installed, run this from a project root:

```bash
ovrt sync
```

`ovrt sync` does not require project config. It uses CLI flags, then `.overtune.toml` (or an older `.overmind.toml`), then global config, then Overtune's built-in default source.

Use this repository as a local or submodule source:

```bash
ovrt sync --source .agent-rules/universal
ovrt sync --watch
```

## Rendered Targets

`ovrt sync` renders the `universal` pack into the native agent rule locations used by common coding agents:

```text
AGENTS.md
CLAUDE.md
GEMINI.md
.cursor/rules/overtune.mdc
.cursorrules
.clinerules/overtune.md
.roo/rules/overtune.md
.agent/rules/overtune.md
```

Overtune replaces only the section between `OVERTUNE:START` and `OVERTUNE:END`. It also recognizes the older `OVERMIND` markers and rewrites them on the next sync. Keep project-specific instructions outside that block.

## Editing Rules

Edit files under `packs/universal/rules/`, then rebuild `AGENTS.md`, which is those files in order with a blank line between them:

```bash
awk 'FNR==1 && NR>1 {print ""} 1' packs/universal/rules/*.md > AGENTS.md
```

`ovrt pack build --source .` does the same.

## Global Skills

To install a skill by hand, copy its folder from `skills/` into `~/.claude/skills/`
(Claude Code) or `~/.codex/skills/` (Codex). Some skills refer to others by name, so
copy those too.

`skills/manifest.toml` lists the skills for `ovrt`. From this checkout, it installs
them all for Codex and Claude Code with:

```bash
ovrt skills sync --global --source ./skills
```

[Feature and AC Workflow](skills/feature-ac-workflow/SKILL.md) turns a new or
existing project into linked feature documents, a root README acceptance board,
and a resumable driver goal. Invoke it as `$feature-ac-workflow` in Codex or
`/feature-ac-workflow` in Claude Code.

[Goal Preflight](skills/goal-preflight/SKILL.md) builds an offline decision
queue before a larger goal. Use `$goal-preflight` in Codex or `/goal-preflight`
in Claude Code. The shared skill contains no project answers or filled goals.

## License

Licensed under either of:

* MIT License ([LICENSE-MIT](LICENSE-MIT) or <http://opensource.org/licenses/MIT>)
* Apache License, Version 2.0 ([LICENSE-APACHE](LICENSE-APACHE) or <http://www.apache.org/licenses/LICENSE-2.0>)

at your option. Copyright (c) 2026 STATION 42 INTERACTIVE LLC.

There is no third-party content: every file here was written for this repository.

Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in the work by you, as defined in the Apache-2.0 license, shall be dual licensed as above, without any additional terms or conditions. Each commit carries a DCO `Signed-off-by:` line; see [CONTRIBUTING.md](CONTRIBUTING.md).
