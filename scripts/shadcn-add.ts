import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const [sample, ...parts] = process.argv.slice(2);

if (!sample || parts.length === 0) {
  console.error("使い方: node scripts/shadcn-add.ts <サンプルのid か site> <部品...>");
  process.exit(1);
}

const home = sample === "site" ? "app/site" : `app/samples/${sample}`;
if (!existsSync(resolve(root, home, "app.css"))) {
  console.error(`${home}/app.css がありません`);
  process.exit(1);
}

const configPath = resolve(root, "components.json");
const original = readFileSync(configPath, "utf8");
const config = JSON.parse(original);
const alias = sample === "site" ? "~/site" : `~/samples/${sample}`;

config.tailwind.css = `${home}/app.css`;
config.aliases = {
  components: `${alias}/components`,
  utils: `${alias}/lib/utils`,
  ui: `${alias}/components/ui`,
  lib: `${alias}/lib`,
  hooks: `${alias}/hooks`,
};

const pinDependencies = () => {
  const manifestPath = resolve(root, "package.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  let changed = false;
  for (const group of ["dependencies", "devDependencies"]) {
    for (const [name, range] of Object.entries<string>(manifest[group] ?? {})) {
      if (!/^[\^~]/.test(range)) continue;
      const installed = JSON.parse(
        readFileSync(resolve(root, "node_modules", name, "package.json"), "utf8"),
      ).version;
      manifest[group][name] = installed;
      changed = true;
    }
  }
  if (!changed) return;
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  execFileSync("npm", ["install"], { cwd: root, stdio: "inherit" });
};

writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
try {
  execFileSync("npx", ["shadcn@4.24.1", "add", "--yes", ...parts], { cwd: root, stdio: "inherit" });
} finally {
  writeFileSync(configPath, original);
}
pinDependencies();
