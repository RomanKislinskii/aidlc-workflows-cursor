// harness/cursor/manifest.ts — the Cursor IDE distribution row.
//
// Projects the harness-neutral core/ tree into dist/cursor/.cursor/ and ships
// Cursor-native entrypoints:
//   - `/aidlc` as an Agent Skill under .cursor/skills/aidlc/
//   - always-applied method context via a .cursor/rules/*.mdc project rule
//   - project-root onboarding doc rendered as AGENTS.md
//
// Cursor has no built-in lifecycle hook system equivalent to Claude/Codex, so
// hook-driven automation (audit, sensors, runtime compile, statusline) is
// delivered by the Cursor/VS Code extension (see harness/cursor/extension/).

import type { HarnessManifest } from "../../scripts/manifest-types.ts";
import onboardingFills from "./onboarding.fills.ts";

const manifest: HarnessManifest = {
  name: "cursor",
  harnessDir: ".cursor",
  tierFlavor: "claude",

  // core/<src> → <harnessDir>/<dst>. Cursor keeps every core dir name as-is.
  // The method ("memory") is emitted at the workspace root under
  // aidlc/spaces/default/memory/ by the packager (not projected into .cursor/).
  coreDirs: [
    { src: "tools", dst: "tools" },
    { src: "aidlc-common", dst: "aidlc-common" },
    { src: "knowledge", dst: "knowledge" },
    { src: "sensors", dst: "sensors" },
    { src: "scopes", dst: "scopes" },
    { src: "agents", dst: "agents" },
    { src: "hooks", dst: "hooks" },
    { src: "skills/aidlc-session-cost", dst: "skills/aidlc-session-cost" },
    { src: "skills/aidlc-replay", dst: "skills/aidlc-replay" },
    { src: "skills/aidlc-outcomes-pack", dst: "skills/aidlc-outcomes-pack" },
  ],

  // Authored Cursor surfaces copied from harness/cursor/<src>.
  harnessFiles: [
    // Orchestrator skill (invoked as `/aidlc` in Cursor Agent chat).
    { src: "skills/aidlc/SKILL.md", dst: "skills/aidlc/SKILL.md" },
    { src: "skills/aidlc/question-rendering.md", dst: "skills/aidlc/question-rendering.md" },
    // Always-applied method rule (Cursor Project Rule format: .mdc).
    { src: "rules/aidlc.mdc", dst: "rules/aidlc.mdc" },
    // Project-root install file(s).
    { src: "dot-gitignore", dst: ".gitignore", projectRoot: true },
  ],

  onboarding: { dst: "AGENTS.md", projectRoot: true, fills: onboardingFills },

  rulesRename: null,
  authoredExempt: [],
  emit: null,
};

export default manifest;

