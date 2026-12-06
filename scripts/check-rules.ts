import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { violations } from "./rules.ts";

const root = resolve(import.meta.dirname, "..");
const checked = /\.(?:[cm]?[jt]sx?|css)$/;

export const scan = () =>
  execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], {
    cwd: root,
    encoding: "utf8",
  })
    .split("\n")
    .filter((rel) => checked.test(rel) && existsSync(resolve(root, rel)))
    .flatMap((rel) => {
      const file = resolve(root, rel);
      return violations(root, file, readFileSync(file, "utf8")).map(
        (reason) => `${rel}: ${reason}`,
      );
    });

if (import.meta.main) {
  const found = scan();
  for (const line of found) console.error(line);
  if (found.length > 0) process.exit(1);
  console.log("check-rules: Tailwind only, no comments, no imports across areas");
}
