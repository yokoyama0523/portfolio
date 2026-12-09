import { home } from "../../content/home";
import { news, newsPage } from "../../content/news";
import { paths } from "../../content/paths";
import { Reveal } from "../Reveal";
import { NewsList } from "../site/NewsList";
import { TextLink } from "../site/TextLink";

export function LatestNews() {
  const text = home.news;
  return (
    <section aria-labelledby="news-title" className="px-gut py-sec">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="news-title" className="font-min text-head leading-head font-medium tracking-2">
            <span className="block overflow-hidden pb-descend">
              <span className="mask-rise">{text.title}</span>
            </span>
          </h2>
        </Reveal>
        <div className="lg:col-span-8">
          <NewsList items={news.slice(0, text.count)} />
          <div className="mt-12 flex justify-end">
            <TextLink to={paths.news}>{newsPage.more}</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
