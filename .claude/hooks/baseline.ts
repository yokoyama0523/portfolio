import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { scan } from "../../scripts/check-rules.ts";

const input: { session_id?: string } = JSON.parse(readFileSync(0, "utf8"));
writeFileSync(
  join(tmpdir(), `portfolio-rules-${input.session_id ?? "default"}.json`),
  JSON.stringify(scan()),
);
