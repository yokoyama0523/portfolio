import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { commitMessageProblems } from "./commit-message.ts";

const [flag, value] = process.argv.slice(2);

const messages: { id: string; text: string }[] =
  flag === "--range"
    ? execFileSync("git", ["log", "--no-merges", "--format=%H%x00%B%x01", value], {
        encoding: "utf8",
      })
        .split("\x01")
        .map((entry) => entry.trim())
        .filter(Boolean)
        .map((entry) => {
          const [id, text] = entry.split("\x00");
          return { id: id.slice(0, 7), text };
        })
    : [{ id: "commit", text: readFileSync(flag, "utf8") }];

const failed = messages
  .map(({ id, text }) => ({
    id,
    header: text.split("\n")[0],
    problems: commitMessageProblems(text),
  }))
  .filter((result) => result.problems.length > 0);

for (const result of failed) {
  console.error(`${result.id} ${result.header}`);
  for (const problem of result.problems) console.error(`  - ${problem}`);
}
if (failed.length > 0) process.exit(1);
