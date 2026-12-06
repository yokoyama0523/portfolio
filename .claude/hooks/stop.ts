import { readFileSync } from "node:fs";
import { scan } from "../../scripts/check-rules.ts";

const SHOWN = 15;

const input: { stop_hook_active?: boolean } = JSON.parse(readFileSync(0, "utf8"));
const found = input.stop_hook_active ? [] : scan();

if (found.length > 0) {
  const listed = found.slice(0, SHOWN).join("\n");
  const rest =
    found.length > SHOWN ? `\nほか ${found.length - SHOWN} 件（npm run check で全件）` : "";
  process.stdout.write(
    JSON.stringify({
      decision: "block",
      reason: `コーディングルール違反が残っています。直してから終える:\n${listed}${rest}`,
    }),
  );
}
