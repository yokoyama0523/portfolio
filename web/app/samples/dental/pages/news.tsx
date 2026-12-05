import { useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { cx } from "~/samples/shared/cx";
import { sampleMeta } from "~/samples/shared/meta";
import { useHydrated } from "~/samples/shared/useHydrated";
import { dotDate, newsPath, usePublicNews } from "../admin/news";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { MobileBar } from "../components/MobileBar";
import { NewsTag } from "../components/NewsTag";
import { PageHead } from "../components/PageHead";
import { pageList } from "../components/pageList";
import { ReserveTab } from "../components/ReserveTab";
import { stamp } from "../components/ui";
import { clinic } from "../content/clinic";
import { newsPage as page } from "../content/news";
import { type NewsCategory, newsCategories, newsCategorySlugs } from "../content/posts";

export const meta = () => sampleMeta("dental", page.meta);

const pagerItem =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-pill border px-4 text-14 tabular-nums";
const pagerLink = (active: boolean) =>
  cx(pagerItem, active ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-sky");
const pagerOff = `${pagerItem} border-line bg-paper opacity-40`;

const search = (category: NewsCategory | null, n: number) => {
  const query = new URLSearchParams();
  if (category) query.set("c", newsCategorySlugs[category]);
  if (n > 1) query.set("page", String(n));
  const value = query.toString();
  return { pathname: clinic.paths.news, search: value ? `?${value}` : "" };
};

export default function DentalNews() {
  const { posts } = usePublicNews();
  const hydrated = useHydrated();
  const [params] = useSearchParams();
  const listRef = useRef<HTMLDivElement>(null);

  const slug = hydrated ? params.get("c") : null;
  const category = newsCategories.find((c) => newsCategorySlugs[c] === slug) ?? null;
  const filtered = category ? posts.filter((post) => post.category === category) : posts;
  const last = Math.max(1, Math.ceil(filtered.length / page.pageSize));
  const asked = hydrated ? Number(params.get("page") ?? "1") : 1;
  const current = Number.isInteger(asked) && asked >= 1 && asked <= last ? asked : 1;
  const shown = filtered.slice((current - 1) * page.pageSize, current * page.pageSize);

  const move = () => {
    listRef.current?.scrollIntoView({ block: "start" });
  };

  const tabs: { label: string; value: NewsCategory | null }[] = [
    { label: page.all, value: null },
    ...newsCategories.map((c) => ({ label: c, value: c })),
  ];

  return (
    <>
      <Header onHome={false} />
      <main>
        <PageHead title={page.title} lead={page.lead} image={page.image} alt={page.alt} />
        <div
          className="mx-auto max-w-news -scroll-mt-16 px-gutter pt-24 max-md:-scroll-mt-10 max-md:pt-16"
          ref={listRef}
        >
          <nav
            className="mb-7 flex flex-wrap gap-2 max-md:mb-5 max-md:flex-nowrap max-md:gap-1.5"
            aria-label={page.filterLabel}
          >
            {tabs.map((tab) => {
              const active = tab.value === category;
              return (
                <Link
                  key={tab.label}
                  to={search(tab.value, 1)}
                  preventScrollReset
                  onClick={move}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "inline-flex min-h-10 items-center rounded-pill border px-5 text-14 tracking-8 max-md:min-h-9.5 max-md:shrink-0 max-md:grow max-md:basis-auto max-md:justify-center max-md:px-2.5 max-md:text-13 max-md:tracking-4",
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-paper hover:border-sky",
                  )}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
          {shown.length === 0 ? (
            <p className="border-t border-ink py-10 text-ink-2">{page.empty}</p>
          ) : (
            <ul className="border-t border-ink">
              {shown.map((post) => (
                <li key={post.id} className="border-b border-line">
                  <Link
                    className="group grid grid-cols-news-list items-center gap-5 py-6 pr-1.5 text-15 leading-note after:size-2 after:rotate-45 after:border-t-hair after:border-r-hair after:border-ink-2 after:transition-transform hover:after:translate-x-0.75 hover:after:border-ink max-md:grid-cols-news-list-md max-md:gap-x-3.5 max-md:gap-y-2 max-md:py-5 max-md:pr-1 max-md:after:col-start-3 max-md:after:row-span-2 max-md:after:row-start-1"
                    to={newsPath(post.id)}
                  >
                    <time className={stamp} dateTime={post.date}>
                      {dotDate(post.date)}
                    </time>
                    <NewsTag
                      category={post.category}
                      className="max-md:col-start-2 max-md:row-start-1 max-md:justify-self-start"
                    />
                    <span className="font-medium group-hover:underline group-hover:underline-offset-5 max-md:col-span-2 max-md:col-start-1 max-md:row-start-2">
                      {post.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {last > 1 && (
            <nav
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
              aria-label={page.pager.label}
            >
              {current > 1 ? (
                <Link
                  className={pagerLink(false)}
                  to={search(category, current - 1)}
                  preventScrollReset
                  onClick={move}
                >
                  {page.pager.prev}
                </Link>
              ) : (
                <span className={pagerOff} aria-disabled="true">
                  {page.pager.prev}
                </span>
              )}
              {pageList(current, last).map((n, i) =>
                n === "gap" ? (
                  <span key={`gap-${i < 2 ? "a" : "b"}`} className="text-ink-2" aria-hidden="true">
                    …
                  </span>
                ) : (
                  <Link
                    key={n}
                    to={search(category, n)}
                    preventScrollReset
                    onClick={move}
                    className={pagerLink(n === current)}
                    aria-label={page.pager.page(n)}
                    aria-current={n === current ? "page" : undefined}
                  >
                    {n}
                  </Link>
                ),
              )}
              {current < last ? (
                <Link
                  className={pagerLink(false)}
                  to={search(category, current + 1)}
                  preventScrollReset
                  onClick={move}
                >
                  {page.pager.next}
                </Link>
              ) : (
                <span className={pagerOff} aria-disabled="true">
                  {page.pager.next}
                </span>
              )}
            </nav>
          )}
        </div>
      </main>
      <Footer onHome={false} />
      <ReserveTab />
      <MobileBar onHome={false} />
    </>
  );
}
