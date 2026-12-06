import { plans } from "./content/plans";
import { store } from "./content/store";

const withoutSlash = (path: string) => path.replace(/\/$/, "");

export const coffeePrerenderPaths = plans.map((plan) =>
  withoutSlash(store.paths.subscribe(plan.id)),
);
