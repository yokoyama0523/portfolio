import { site } from "./site";

const home = site.home;

const segments = (...parts: (string | number | undefined)[]) =>
  parts
    .filter((part) => part !== undefined && part !== "")
    .map((part) => `${encodeURIComponent(String(part))}/`)
    .join("");

const withQuery = (path: string, query = "") => (query ? `${path}?${query}` : path);

export const newArrivals = "new";

export const paths = {
  home,
  looks: `${home}#looks`,
  list: (cat = "", page = 1, query = "") =>
    withQuery(`${home}list/${segments(cat, page > 1 ? "page" : "", page > 1 ? page : "")}`, query),
  search: (q: string) => withQuery(`${home}list/`, new URLSearchParams({ q }).toString()),
  item: (id: string, color?: string) =>
    withQuery(
      `${home}item/${segments(id)}`,
      color ? new URLSearchParams({ color }).toString() : "",
    ),
  cart: `${home}cart/`,
  checkout: `${home}checkout/`,
  account: (tab = "") => `${home}account/${segments(tab)}`,
  guide: (hash = "") => `${home}guide/${hash ? `#${hash}` : ""}`,
  admin: (section = "", page = "", id = "", query = "") =>
    withQuery(`${home}admin/${segments(section, page, id)}`, query),
};
