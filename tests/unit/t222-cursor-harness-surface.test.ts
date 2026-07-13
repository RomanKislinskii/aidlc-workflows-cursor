import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { REPO_ROOT } from "../harness/fixtures.ts";

const PACKAGE_SCRIPT = join(REPO_ROOT, "scripts", "package.ts");
const CURSOR_DIST = join(REPO_ROOT, "dist", "cursor");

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

  test("committed dist/cursor ships key surfaces", () => {
    expect(existsSync(join(CURSOR_DIST, "AGENTS.md"))).toBe(true);
    expect(existsSync(join(CURSOR_DIST, ".cursor", "skills", "aidlc", "SKILL.md"))).toBe(true);
    expect(existsSync(join(CURSOR_DIST, ".cursor", "rules", "aidlc.mdc"))).toBe(true);
    expect(existsSync(join(CURSOR_DIST, "aidlc", "spaces", "default", "memory", "org.md"))).toBe(true);
  });

  test("committed dist/cursor matches the packaging script (drift guard)", () => {
    const r = spawnSync("bun", [PACKAGE_SCRIPT, "cursor", "--check"], {
      encoding: "utf-8",
      cwd: REPO_ROOT,
    });
    if (r.status !== 0) console.error(r.stderr);
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("in sync");
  });

  test("doctor passes on shipped dist/cursor without settings.json", () => {
    const utility = join(CURSOR_DIST, ".cursor", "tools", "aidlc-utility.ts");
    const r = spawnSync("bun", [utility, "doctor"], {
      encoding: "utf-8",
      cwd: join(CURSOR_DIST),
    });
    if (r.status !== 0) console.error(r.stdout, r.stderr);
    expect(r.stdout).toContain("AI-DLC Health Check");
    expect(r.stdout).not.toContain("settings.json present");
    expect(r.stdout).toContain("skills/aidlc/SKILL.md present");
    expect(r.stdout).toContain("rules/aidlc.mdc present");
    expect(r.status).toBe(0);
  });
});

