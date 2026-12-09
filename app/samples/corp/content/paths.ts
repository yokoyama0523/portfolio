import { site } from "./site";

const home = site.home;

const slash = (part: string) => (part ? `${part}/` : "");

export const slugs = {
  about: "about/",
  technology: "technology/",
  works: "works/",
  work: (slug: string) => `works/${slug}/`,
  company: "company/",
  news: "news/",
  newsItem: (id: string) => `news/${id}/`,
};

export const paths = {
  home,
  about: `${home}${slugs.about}`,
  technology: `${home}${slugs.technology}`,
  works: `${home}${slugs.works}`,
  work: (slug: string) => `${home}${slugs.work(slug)}`,
  company: `${home}${slugs.company}`,
  news: `${home}${slugs.news}`,
  newsItem: (id: string) => `${home}${slugs.newsItem(id)}`,
  quote: `${home}quote/`,
  visit: `${home}quote/visit/`,
  admin: (section = "", id = "", query = "") =>
    `${home}admin/${slash(section)}${slash(id)}${query ? `?${query}` : ""}`,
};
