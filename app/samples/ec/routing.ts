import { accountPage } from "./content/account";
import { products } from "./content/catalog";
import { officeSections } from "./content/office/nav";
import { listPagePaths } from "./store/filter";

export const ecBase = "portfolio/ec";

const withoutSlash = (path: string) => path.replace(/\/$/, "");

export const ecPrerenderPaths = [
  ...listPagePaths().map(withoutSlash),
  ...products.map((product) => `/${ecBase}/item/${product.id}`),
  `/${ecBase}/admin`,
  ...officeSections.flatMap((section) =>
    section.pages
      .filter((page) => !page.hidden)
      .map((page) => [section.id, page.id].filter(Boolean).join("/"))
      .filter(Boolean)
      .map((path) => `/${ecBase}/admin/${path}`),
  ),
  `/${ecBase}/account`,
  ...accountPage.tabs.slice(1).map((tab) => `/${ecBase}/account/${tab.id}`),
];
