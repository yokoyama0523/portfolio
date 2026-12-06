import { site } from "./site";

const home = site.home;

export const paths = {
  home,
  looks: `${home}#looks`,
  list: (query = "") => `${home}list/${query ? `?${query}` : ""}`,
  item: (id: string, color?: string) =>
    `${home}item/${id}/${color ? `?c=${encodeURIComponent(color)}` : ""}`,
  cart: `${home}cart/`,
  checkout: `${home}checkout/`,
  account: (tab = "") => `${home}account/${tab ? `${tab}/` : ""}`,
  guide: (hash = "") => `${home}guide/${hash ? `#${hash}` : ""}`,
  admin: (section = "", page = "", query = "") =>
    `${home}admin/${section ? `${section}/` : ""}${page ? `${page}/` : ""}${query ? `?${query}` : ""}`,
};
