import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { scan } from "../../scripts/check-rules.ts";

const SHOWN = 15;

const input: { stop_hook_active?: boolean; session_id?: string } = JSON.parse(
  readFileSync(0, "utf8"),
);
const baselineFile = join(tmpdir(), `portfolio-rules-${input.session_id ?? "default"}.json`);
const current = input.stop_hook_active ? [] : scan();
if (!existsSync(baselineFile)) writeFileSync(baselineFile, JSON.stringify(current));
const before = new Set<string>(JSON.parse(readFileSync(baselineFile, "utf8")));
const found = current.filter((item) => !before.has(item));

if (found.length > 0) {
  const listed = found.slice(0, SHOWN).join("\n");
  const rest =
    found.length > SHOWN ? `\nほか ${found.length - SHOWN} 件（npm run check で全件）` : "";
  process.stdout.write(
    JSON.stringify({
      decision: "block",
      reason: `この作業で増えたコーディングルール違反があります。直してから終える:\n${listed}${rest}`,
    }),
  );
}
