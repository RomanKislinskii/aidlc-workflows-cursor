# AI-DLC on Cursor — Extension

This folder contains a VS Code/Cursor-compatible extension that provides:

- **Command Palette actions** (`AIDLC: Doctor`, `AIDLC: Status`, …) that run the shared bun tools in `.cursor/tools/`.
- **Hook-like automation** by invoking the shared hook scripts in `.cursor/hooks/`:
  - session-start (best-effort)
  - write-driven audit + sensors for artifacts/diary files under `aidlc-docs/` or `aidlc/spaces/*/intents/`

## Development install (Cursor)

1. Copy the framework into a project using `dist/cursor/` (once it exists).
2. Open this repo in Cursor.
3. Use VS Code “Run Extension” workflow (Cursor supports VS Code extensions) to run the extension in an Extension Development Host.

Packaging into a `.vsix` and publishing are out of scope for the framework repo’s deterministic core; the extension is shipped as source to keep the harness thin and auditable.

