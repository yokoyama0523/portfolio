import type { NewsItem } from "../../content/news";
import { newsPage } from "../../content/news";
import { paths } from "../../content/paths";
import { dotDate } from "../../lib/format";
import { TextLink } from "../site/TextLink";

export function NewsArticle({ item }: { item: NewsItem }) {
  return (
    <article className="grid gap-12 px-gut pb-sec lg:grid-cols-12">
      <p className="flex gap-5 text-13 tracking-6 text-mute lg:col-span-3 lg:flex-col lg:gap-2">
        <time dateTime={item.date} className="font-num tracking-4">
          {dotDate(item.date)}
        </time>
        <span>{item.category}</span>
      </p>
      <div className="grid gap-6 border-t border-ink pt-10 text-16 leading-body tracking-4 lg:col-span-7">
        {item.body.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <TextLink to={paths.news} className="mt-8 justify-self-start">
          {newsPage.back}
        </TextLink>
      </div>
    </article>
  );
}
