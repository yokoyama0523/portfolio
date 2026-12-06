import { accountPage } from "./content/account";
import { products } from "./content/catalog";
import { officeSections } from "./content/office/nav";

export const ecBase = "portfolio/ec";

export const ecPrerenderPaths = [
  ...products.map((product) => `/${ecBase}/item/${product.id}`),
  `/${ecBase}/admin`,
  ...officeSections.flatMap((section) =>
    section.pages
      .map((page) => [section.id, page.id].filter(Boolean).join("/"))
      .filter(Boolean)
      .map((path) => `/${ecBase}/admin/${path}`),
  ),
  `/${ecBase}/account`,
  ...accountPage.tabs.slice(1).map((tab) => `/${ecBase}/account/${tab.id}`),
];
