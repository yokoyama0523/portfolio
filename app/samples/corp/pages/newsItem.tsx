import { NewsArticle } from "../components/news/NewsArticle";
import { Missing } from "../components/site/Missing";
import { PageHead } from "../components/site/PageHead";
import { SitePage } from "../components/site/SitePage";
import { nav } from "../content/nav";
import { news, newsPage } from "../content/news";
import { paths, slugs } from "../content/paths";
import { site } from "../content/site";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import type { Route } from "./+types/newsItem";

const findItem = (id: string | undefined) => news.find((item) => item.id === id);

export const meta = ({ params }: Route.MetaArgs) => {
  const item = findItem(params.id);
  if (!item) return pageMeta({ title: nav.missing.title, noindex: true });
  return pageMeta({
    title: `${item.title}｜${newsPage.title}｜${site.name}`,
    description: item.body[0],
    slug: slugs.newsItem(item.id),
  });
};

export const handle: ChromeHandle = { text: "site" };

export default function CorpNewsItem({ params }: Route.ComponentProps) {
  const item = findItem(params.id);
  return (
    <SitePage>
      {item ? (
        <>
          <PageHead
            title={item.title}
            size="article"
            trail={[{ label: newsPage.title, to: paths.news }]}
          />
          <NewsArticle item={item} />
        </>
      ) : (
        <Missing />
      )}
    </SitePage>
  );
}
