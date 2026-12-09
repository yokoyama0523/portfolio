import { Link } from "react-router";
import type { NewsItem } from "../../content/news";
import { paths } from "../../content/paths";
import { dotDate } from "../../lib/format";

export function NewsList({ items }: { items: readonly NewsItem[] }) {
  return (
    <ul className="border-t border-rule">
      {items.map((item) => (
        <li key={item.id} className="border-b border-rule">
          <Link
            to={paths.newsItem(item.id)}
            className="grid grid-cols-news items-baseline gap-x-8 gap-y-1 py-6 transition-colors duration-300 hover:text-blue max-sm:grid-cols-1"
          >
            <span className="flex items-baseline gap-5 text-13 tracking-6 text-mute">
              <time dateTime={item.date} className="font-num tracking-4">
                {dotDate(item.date)}
              </time>
              <span>{item.category}</span>
            </span>
            <span className="text-16 leading-relaxed tracking-4">{item.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
