import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { editViolations } from "../../scripts/rules.ts";

type Edit = { new_string?: unknown };
type ToolInput = { file_path?: unknown; content?: unknown; new_string?: unknown; edits?: Edit[] };

const input: { tool_input?: ToolInput } = JSON.parse(readFileSync(0, "utf8"));
const root = resolve(import.meta.dirname, "../..");
const tool = input.tool_input ?? {};

if (typeof tool.file_path === "string") {
  const text = [tool.content, tool.new_string, ...(tool.edits ?? []).map((edit) => edit.new_string)]
    .filter((value): value is string => typeof value === "string")
    .join("\n");
  const found = editViolations(root, resolve(root, tool.file_path), text);
  if (found.length > 0) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason: `コーディングルール違反:\n${found.join("\n")}`,
        },
      }),
    );
  }
}
