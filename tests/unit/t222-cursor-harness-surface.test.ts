import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

describe("t222 cursor harness surface", () => {
  test("harness/cursor manifest exists and declares .cursor", () => {
    const repoRoot = join(import.meta.dir, "..", "..");
    const manifestPath = join(repoRoot, "harness", "cursor", "manifest.ts");
    expect(existsSync(manifestPath)).toBe(true);

    // Import the manifest module and validate key fields.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const m = require(manifestPath).default as {
      name: string;
      harnessDir: string;
      onboarding?: { dst: string; projectRoot?: boolean };
    };
    expect(m.name).toBe("cursor");
    expect(m.harnessDir).toBe(".cursor");
    expect(m.onboarding?.dst).toBe("AGENTS.md");
    expect(m.onboarding?.projectRoot).toBe(true);
  });

  test("authored cursor surfaces exist", () => {
    const repoRoot = join(import.meta.dir, "..", "..");
    const root = join(repoRoot, "harness", "cursor");
    expect(existsSync(join(root, "skills", "aidlc", "SKILL.md"))).toBe(true);
    expect(existsSync(join(root, "skills", "aidlc", "question-rendering.md"))).toBe(true);
    expect(existsSync(join(root, "rules", "aidlc.mdc"))).toBe(true);
    expect(existsSync(join(root, "onboarding.fills.ts"))).toBe(true);
    expect(existsSync(join(root, "dot-gitignore"))).toBe(true);
  });
});

