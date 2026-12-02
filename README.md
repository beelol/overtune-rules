# Overtune Rules

Source rules for Overtune (`ovrt`) and compatible AI coding agents.

This repository is intentionally lightweight so projects can use it as a rule source or git submodule without vendoring CLI source code.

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
- `AGENTS.md` is the generated universal baseline for tools that read a single root file.
- `skills/` contains reusable skills, registered in `skills/manifest.toml`.
- `knowledge/` holds short notes on the standards behind the rules.
- `sync.sh` is a compatibility shim for older installs.

## Usage

`AGENTS.md` works on its own: copy it into a project, or point a tool that reads `AGENTS.md` at it.

With the Overtune command-line tool (`ovrt`) installed, run this from a project root:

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

The `universal` pack renders into the native agent rule locations used by common coding agents:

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

Edit files under `packs/universal/rules/`, then rebuild generated artifacts with:

```bash
ovrt pack build --source .
```

## Global Skills

`skills/manifest.toml` registers reusable skills. From this checkout, reconcile
them into global Codex and Claude installations with:

```bash
ovrt skills sync --global --source ./skills
```

[Feature and AC Workflow](skills/feature-ac-workflow/SKILL.md) turns a new or
existing project into linked feature documents, a root README acceptance board,
and a resumable driver goal. Invoke it as `$feature-ac-workflow`.

## License

Licensed under either of:

* MIT License ([LICENSE-MIT](LICENSE-MIT) or <http://opensource.org/licenses/MIT>)
* Apache License, Version 2.0 ([LICENSE-APACHE](LICENSE-APACHE) or <http://www.apache.org/licenses/LICENSE-2.0>)

at your option. Copyright (c) 2026 STATION 42 INTERACTIVE LLC.

There is no third-party content: every file here was written for this repository.

Unless you explicitly state otherwise, any contribution intentionally submitted for inclusion in the work by you, as defined in the Apache-2.0 license, shall be dual licensed as above, without any additional terms or conditions. Each commit carries a DCO `Signed-off-by:` line; see [CONTRIBUTING.md](CONTRIBUTING.md).
