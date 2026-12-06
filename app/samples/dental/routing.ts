import { adminViews } from "./content/adminViews";
import { seedNews } from "./content/posts";

export const dentalBase = "portfolio/dental";

export const dentalPrerenderPaths = [
  ...seedNews.map((post) => `/${dentalBase}/news/${post.id}`),
  `/${dentalBase}/admin`,
  ...adminViews.slice(1).map((view) => `/${dentalBase}/admin/${view.id}`),
];
