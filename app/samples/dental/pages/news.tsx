import { useRef } from "react";
import { Link, useParams } from "react-router";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { MobileBar } from "../components/MobileBar";
import { NewsPager } from "../components/NewsPager";
import { NewsTag } from "../components/NewsTag";
import { PageHead } from "../components/PageHead";
import { ReserveTab } from "../components/ReserveTab";
import { Stamp } from "../components/Stamp";
import { clinic, newsSlug } from "../content/clinic";
import { newsPage as page } from "../content/news";
import { type NewsCategory, newsCategories, newsCategorySlugs } from "../content/posts";
import { pageMeta } from "../lib/meta";
import { cn } from "../lib/utils";
import { dotDate, newsPath, usePublicNews } from "../store/news";

type Params = { cat?: string; page?: string };

const categoryOf = (slug?: string) =>
  newsCategories.find((item) => newsCategorySlugs[item] === slug) ?? null;

const pageOf = (value?: string) => {
  const n = Number(value ?? "1");
  return Number.isInteger(n) && n >= 1 ? n : 1;
};

export const meta = ({ params }: { params: Params }) => {
  const category = categoryOf(params.cat);
  const n = pageOf(params.page);
  if (!category && n === 1) return pageMeta(page.meta);
  return pageMeta({
    ...page.meta,
    title: `${page.pageTitle(category ?? "", n)}｜${clinic.name}`,
    slug: newsSlug(params.cat && category ? params.cat : "", n),
  });
};

const listPath = (category: NewsCategory | null, n: number) =>
  clinic.paths.newsList(category ? newsCategorySlugs[category] : "", n);

export default function DentalNews() {
  const { posts } = usePublicNews();
  const params = useParams<Params>();
  const listRef = useRef<HTMLDivElement>(null);

  const category = categoryOf(params.cat);
  const filtered = category ? posts.filter((post) => post.category === category) : posts;
  const last = Math.max(1, Math.ceil(filtered.length / page.pageSize));
  const asked = pageOf(params.page);
  const current = asked <= last ? asked : 1;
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
                  to={listPath(tab.value, 1)}
                  preventScrollReset
                  onClick={move}
                  aria-current={active ? "page" : undefined}
                  className={cn(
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
                    <Stamp dateTime={post.date}>{dotDate(post.date)}</Stamp>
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
          <NewsPager
            text={page.pager}
            current={current}
            last={last}
            hrefOf={(n) => listPath(category, n)}
            onMove={move}
          />
        </div>
      </main>
      <Footer onHome={false} />
      <ReserveTab />
      <MobileBar onHome={false} />
    </>
  );
}
