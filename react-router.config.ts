import type { Config } from "@react-router/dev/config";
import { itemPrerenderPaths } from "./app/samples/ceramic/content/items";
import { coffeePrerenderPaths } from "./app/samples/coffee/routing";
import { dentalPrerenderPaths } from "./app/samples/dental/routing";
import { ecPrerenderPaths } from "./app/samples/ec/routing";

export default {
  ssr: false,
  prerender: ({ getStaticPaths }) => [
    ...getStaticPaths(),
    ...itemPrerenderPaths,
    ...coffeePrerenderPaths,
    ...dentalPrerenderPaths,
    ...ecPrerenderPaths,
  ],
} satisfies Config;
