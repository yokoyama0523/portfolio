import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const [sample, ...parts] = process.argv.slice(2);

if (!sample || parts.length === 0) {
  console.error("使い方: node scripts/shadcn-add.ts <サンプルのid> <部品...>");
  process.exit(1);
}

const home = `app/samples/${sample}`;
if (!existsSync(resolve(root, home, "app.css"))) {
  console.error(`${home}/app.css がありません`);
  process.exit(1);
}

const configPath = resolve(root, "components.json");
const original = readFileSync(configPath, "utf8");
const config = JSON.parse(original);
const alias = `~/samples/${sample}`;

config.tailwind.css = `${home}/app.css`;
config.aliases = {
  components: `${alias}/components`,
  utils: `${alias}/lib/utils`,
  ui: `${alias}/components/ui`,
  lib: `${alias}/lib`,
  hooks: `${alias}/hooks`,
};

writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
try {
  execFileSync("npx", ["shadcn@4.24.1", "add", "--yes", ...parts], { cwd: root, stdio: "inherit" });
} finally {
  writeFileSync(configPath, original);
}
