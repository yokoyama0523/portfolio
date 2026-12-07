import { adminSections } from "./content/admin";
import { quoteId, seedQuotes, seedVisits, visitId } from "./content/seeds";

export const corpBase = "portfolio/corp";

const admin = `/${corpBase}/admin`;

export const corpPrerenderPaths = [
  admin,
  ...adminSections.filter((section) => section.id).map((section) => `${admin}/${section.id}`),
  ...seedQuotes.map((seed) => `${admin}/quotes/${quoteId(seed.no)}`),
  ...seedVisits.map((seed) => `${admin}/visits/${visitId(seed.no)}`),
];
