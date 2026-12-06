import { adminViews } from "./content/adminViews";
import { newsSlug } from "./content/clinic";
import { newsPage } from "./content/news";
import { newsCategories, newsCategorySlugs, seedNews } from "./content/posts";

export const dentalBase = "portfolio/dental";

const pagesOf = (count: number) =>
  Array.from({ length: Math.ceil(count / newsPage.pageSize) }, (_, i) => i + 1);

const newsListPaths = [
  ...pagesOf(seedNews.length)
    .slice(1)
    .map((n) => newsSlug("", n)),
  ...newsCategories.flatMap((category) =>
    pagesOf(seedNews.filter((post) => post.category === category).length).map((n) =>
      newsSlug(newsCategorySlugs[category], n),
    ),
  ),
];

export const dentalPrerenderPaths = [
  ...newsListPaths.map((slug) => `/${dentalBase}/${slug.replace(/\/$/, "")}`),
  ...seedNews.map((post) => `/${dentalBase}/news/${post.id}`),
  `/${dentalBase}/admin`,
  ...adminViews.slice(1).map((view) => `/${dentalBase}/admin/${view.id}`),
];
