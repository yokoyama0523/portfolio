import { Link } from "react-router";
import { clinic, hours } from "../../content/clinic";
import { home } from "../../content/home";
import { latestNewsCount } from "../../content/news";
import { dotDate, newsPath, usePublicNews } from "../../store/news";
import { HoursNotes } from "../HoursNotes";
import { HoursTable } from "../HoursTable";
import { NewsTag } from "../NewsTag";
import { TelLink } from "../TelLink";

const head = "flex items-baseline justify-between gap-4 border-b border-ink pb-3.5";
const headTitle = "font-min text-19 font-semibold leading-normal tracking-14";

export function Info() {
  const { posts } = usePublicNews();
  return (
    <div className="mx-auto grid max-w-content grid-cols-2 gap-18 px-gutter pt-20 max-md:grid-cols-1 max-md:gap-14 max-md:pt-14">
      <section aria-labelledby="info-news">
        <div className={head}>
          <h2 id="info-news" className={headTitle}>
            {home.news.title}
          </h2>
          <Link className="text-13 text-ink-2 underline underline-offset-5" to={clinic.paths.news}>
            {home.news.more}
          </Link>
        </div>
        <ul>
          {posts.slice(0, latestNewsCount).map((post) => (
            <li key={post.id}>
              <Link
                className="group grid grid-cols-news-row items-center gap-4 border-b border-line py-4.5 text-14 leading-note max-md:grid-cols-news-row-md max-md:gap-x-3.5 max-md:gap-y-1.5"
                to={newsPath(post.id)}
              >
                <time className="tracking-4 text-ink-2 tabular-nums" dateTime={post.date}>
                  {dotDate(post.date)}
                </time>
                <NewsTag category={post.category} className="max-md:justify-self-start" />
                <span className="group-hover:underline group-hover:underline-offset-5 max-md:col-span-full">
                  {post.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="info-hours">
        <div className={head}>
          <h2 id="info-hours" className={headTitle}>
            {hours.title}
          </h2>
        </div>
        <HoursTable className="mt-1.5 text-14" headClassName="pt-3.5" />
        <HoursNotes />
        <p className="mt-5.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <TelLink label={home.hours.telLabel} className="text-28 max-xs:text-26" />
        </p>
      </section>
    </div>
  );
}
