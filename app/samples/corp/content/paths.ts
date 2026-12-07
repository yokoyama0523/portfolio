import { site } from "./site";

const home = site.home;

const slash = (part: string) => (part ? `${part}/` : "");

export const paths = {
  home,
  quote: `${home}quote/`,
  visit: `${home}quote/visit/`,
  admin: (section = "", id = "", query = "") =>
    `${home}admin/${slash(section)}${slash(id)}${query ? `?${query}` : ""}`,
};
