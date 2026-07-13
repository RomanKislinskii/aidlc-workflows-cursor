# Running AI-DLC on Cursor IDE

Cursor runs AI-DLC via **project skills** (`.cursor/skills/`) and **project rules** (`.cursor/rules/*.mdc`).

## Install

Copy the Cursor harness distribution into your project:

```bash
cp -r dist/cursor/.cursor your-project/.cursor
cp -r dist/cursor/aidlc   your-project/aidlc
cp dist/cursor/AGENTS.md  your-project/AGENTS.md   # merge if you already have one
```

The `aidlc/` shell ships the pre-built `aidlc/spaces/default/memory/` method tree the engine reads; `/aidlc --doctor` fails its workspace checks without it.

## Invoke

Open the project in Cursor. In Agent chat, run:

- `/aidlc --doctor` to validate the install (checks `.cursor/skills/aidlc/SKILL.md` and `.cursor/rules/aidlc.mdc` — not Claude Code's `settings.json`)
- `/aidlc <description>` to start a workflow
- `/aidlc --status` to see progress

The `/aidlc` entrypoint is a **Cursor Skill** shipped at `.cursor/skills/aidlc/SKILL.md`.

## Extension bridge (recommended)

Cursor does not expose Claude/Codex-style lifecycle hooks (SessionStart/PreToolUse/PostToolUse/Stop) to project files. To approximate hook-driven behavior (audit logging, sensor firing on artifact writes, status bar helpers, palette utilities), this repo ships a VS Code/Cursor-compatible extension source at:

- `harness/cursor/extension/`

At minimum, the extension provides:

- `AIDLC: Doctor`, `AIDLC: Status`, `AIDLC: Init`, `AIDLC: Compile stage graph`, `AIDLC: Compile runtime graph`
- best-effort write-driven audit + sensors for files under `aidlc-docs/` and `aidlc/spaces/*/intents/`

## What’s different on Cursor

- **Gates render as numbered prose options** (no structured-question widget in this harness).
- **Stop-hook forwarding-loop enforcement is not available** (no “turn end” hook seam); the workflow is still correct, but relies on the orchestrator skill’s loop discipline.
- **Reviewer-scope blocking is not available** (no pre-tool seam in Cursor’s agent tool pipeline).

