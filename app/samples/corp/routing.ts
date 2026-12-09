import { adminSections } from "./content/admin";
import { news } from "./content/news";
import { slugs } from "./content/paths";
import { quoteId, seedQuotes, seedVisits, visitId } from "./content/seeds";
import { works } from "./content/works";

export const corpBase = "portfolio/corp";

const admin = `/${corpBase}/admin`;

const site = (slug: string) => `/${corpBase}/${slug}`.replace(/\/$/, "");

export const corpPrerenderPaths = [
  ...works.map((work) => site(slugs.work(work.slug))),
  ...news.map((item) => site(slugs.newsItem(item.id))),
  admin,
  ...adminSections.filter((section) => section.id).map((section) => `${admin}/${section.id}`),
  ...seedQuotes.map((seed) => `${admin}/quotes/${quoteId(seed.no)}`),
  ...seedVisits.map((seed) => `${admin}/visits/${visitId(seed.no)}`),
];
