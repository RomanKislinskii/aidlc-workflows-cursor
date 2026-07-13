// harness/cursor/onboarding.fills.ts — Cursor IDE onboarding-doc fills.
// Rendered with core/templates/onboarding.md by scripts/onboarding.ts into
// dist/cursor/AGENTS.md (project root). {{HARNESS_DIR}} stays for the packager
// transform (→ .cursor).

import type { OnboardingFills } from "../../scripts/onboarding.ts";

const fills: OnboardingFills = {
  invoke: "/aidlc",
  slots: {
    title_block: `# Project Name <!-- Replace with your project name -->

This project uses AI-DLC (AI-Driven Development Life Cycle) for structured development, running on the **Cursor IDE harness**.

- Invoke the orchestrator in Agent chat with \`/aidlc\` followed by a scope or description.
- Run \`/aidlc --doctor\` to validate the install and workspace shell.
- Run \`/aidlc --status\` for progress, \`/aidlc --help\` for usage, and \`/aidlc --version\` for the framework version.

AI-DLC’s deterministic engine, state machine, stage definitions, and audit format are shared across harnesses; this harness differs mainly in how it integrates with the editor.`,

    prereq_bullets: `- **Cursor Agent + Skills**: This harness ships \`.cursor/skills/aidlc/\` so \`/aidlc\` works as a skill in Agent chat.
- **bun**: Required for the CLI tools and (optionally) the extension-driven hook scripts. Install via \`curl -fsSL https://bun.sh/install | bash\`. On Windows: \`powershell -c "irm bun.sh/install.ps1 | iex"\`. Ensure \`bun\` is on PATH for non-interactive shells.
- **Extension (recommended)**: The Cursor/VS Code extension enables hook-like automation (audit/sensors/statusline) by triggering the shared hook scripts from editor events and palette commands.`,

    prereq_bullets_tail: "",

    agents_note: `Cursor loads the orchestrator as a Skill (\`/aidlc\`). The 11 agent personas are shipped as \`.md\` files under \`{{HARNESS_DIR}}/agents/\` and are adopted inline by the conductor or invoked via delegated stages as the engine directs.`,

    structure_extra: "",

    guide_pointer: `See \`docs/guide/harnesses/cursor-ide.md\` for Cursor-specific install and behavior notes.`,

    sections_before_resumption: `## AI-DLC Method (Cursor rule)

The AI-DLC method (layered practice files: \`org.md\`, \`team.md\`, \`project.md\`, and \`phases/<phase>.md\`) is authored once at the workspace root under \`aidlc/spaces/default/memory/\` and is imported into Cursor Agent context via the shipped project rule \`{{HARNESS_DIR}}/rules/aidlc.mdc\` (Cursor Project Rules are \`.mdc\` files in \`.cursor/rules/\`).

Edit the method in \`aidlc/spaces/<space>/memory/\` — it is the single hand-editable source of truth, identical across harnesses.`,

    sections_after_resumption: "",

    gitignore_extra: "",
  },
};

export default fills;

