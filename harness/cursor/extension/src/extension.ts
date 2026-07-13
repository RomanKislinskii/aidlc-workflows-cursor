import * as path from "path";
import * as vscode from "vscode";
import { spawn } from "child_process";

function workspaceRoot(): string | null {
  const folder = vscode.workspace.workspaceFolders?.[0];
  return folder?.uri.fsPath ?? null;
}

function runBun(args: string[], opts?: { cwd?: string; stdinJson?: unknown }): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve) => {
    const cwd = opts?.cwd ?? workspaceRoot() ?? process.cwd();
    const child = spawn("bun", args, { cwd });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d.toString()));
    child.stderr.on("data", (d) => (stderr += d.toString()));
    child.on("close", (code) => resolve({ code: code ?? -1, stdout, stderr }));
    if (opts?.stdinJson !== undefined) {
      child.stdin.write(JSON.stringify(opts.stdinJson));
      child.stdin.end();
    }
  });
}

async function runUtility(subcommand: string, extraArgs: string[] = []): Promise<void> {
  const root = workspaceRoot();
  if (!root) {
    vscode.window.showErrorMessage("AIDLC: No workspace folder open.");
    return;
  }
  const tool = path.join(root, ".cursor", "tools", "aidlc-utility.ts");
  const r = await runBun([tool, subcommand, ...extraArgs], { cwd: root });
  const out = (r.stdout + r.stderr).trim();
  if (r.code === 0) {
    vscode.window.showInformationMessage(out.length > 0 ? out : `AIDLC: ${subcommand} OK`);
  } else {
    vscode.window.showErrorMessage(out.length > 0 ? out : `AIDLC: ${subcommand} failed (${r.code})`);
  }
}

async function runHook(hookFile: string, stdinJson: unknown): Promise<void> {
  const root = workspaceRoot();
  if (!root) return;
  const hook = path.join(root, ".cursor", "hooks", hookFile);
  await runBun([hook], { cwd: root, stdinJson });
}

export function activate(context: vscode.ExtensionContext): void {
  const status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  status.text = "AIDLC: ready";
  status.command = "aidlc.status";
  status.show();
  context.subscriptions.push(status);

  // SessionStart equivalent (best-effort).
  void runHook("aidlc-session-start.ts", { hook_event_name: "SessionStart", source: "startup" });

  // Palette commands (utility parity).
  context.subscriptions.push(vscode.commands.registerCommand("aidlc.doctor", () => runUtility("doctor")));
  context.subscriptions.push(vscode.commands.registerCommand("aidlc.status", () => runUtility("status")));
  context.subscriptions.push(vscode.commands.registerCommand("aidlc.init", () => runUtility("init")));
  context.subscriptions.push(vscode.commands.registerCommand("aidlc.compileStageGraph", () => runUtility("compile")));
  context.subscriptions.push(vscode.commands.registerCommand("aidlc.compileRuntimeGraph", async () => {
    const root = workspaceRoot();
    if (!root) return;
    const hook = path.join(root, ".cursor", "hooks", "aidlc-runtime-compile.ts");
    const payload = { hook_event_name: "PostToolUse", tool_name: "Bash", tool_input: { command: "" } };
    const r = await runBun([hook], { cwd: root, stdinJson: payload });
    const out = (r.stdout + r.stderr).trim();
    if (r.code === 0) vscode.window.showInformationMessage(out.length > 0 ? out : "AIDLC: runtime compile OK");
    else vscode.window.showErrorMessage(out.length > 0 ? out : `AIDLC: runtime compile failed (${r.code})`);
  }));

  // Write-driven audit + sensors (best-effort, non-blocking).
  context.subscriptions.push(vscode.workspace.onDidSaveTextDocument(async (doc) => {
    const root = workspaceRoot();
    if (!root) return;
    const filePath = doc.uri.fsPath;
    // Mirror the hook’s broad match intent: only files under aidlc-docs/ or intents/ are artifacts/diary.
    const norm = filePath.replace(/\\/g, "/");
    if (!norm.includes("/aidlc-docs/") && !norm.includes("/intents/")) return;
    const payload = { hook_event_name: "PostToolUse", tool_name: "Write", tool_input: { file_path: filePath } };
    await runHook("aidlc-audit-logger.ts", payload);
    await runHook("aidlc-sensor-fire.ts", payload);
  }));
}

export function deactivate(): void {}

