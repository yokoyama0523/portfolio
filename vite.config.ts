import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { imagetools } from "vite-imagetools";

const sampleCn = (): Plugin => ({
  name: "sample-cn",
  enforce: "pre",
  resolveId(source, importer) {
    if (source !== "cn" || !importer) return null;
    const home = importer.match(/^(.*\/app\/(?:samples\/[^/]+|site))\//)?.[1];
    const utils = home && `${home}/lib/utils.ts`;
    return utils && importer !== utils && existsSync(utils) ? utils : null;
  },
});

export default defineConfig({
  plugins: [sampleCn(), imagetools(), tailwindcss(), reactRouter()],
  resolve: {
    alias: { "~": fileURLToPath(new URL("./app", import.meta.url)) },
  },
  ssr: { noExternal: ["cn"] },
});
