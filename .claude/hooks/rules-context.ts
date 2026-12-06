import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const skill = readFileSync(
  resolve(import.meta.dirname, "../skills/portfolio-rules/SKILL.md"),
  "utf8",
).replace(/^---[\s\S]*?---\n/, "");

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext: `このリポジトリでは次の決まりを例外なく守る。違反はフックが書き込みと終了を止める。\n\n${skill}`,
    },
  }),
);
