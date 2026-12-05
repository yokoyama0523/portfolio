import { Link } from "react-router";
import { sampleMeta } from "~/samples/shared/meta";
import { dotDate, keyedParagraphs, newsPath, paragraphs, usePublicNews } from "../admin/news";
import { Crumbs } from "../components/Crumbs";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { MobileBar } from "../components/MobileBar";
import { NewsTag } from "../components/NewsTag";
import { ReserveTab } from "../components/ReserveTab";
import { btn, h1, heading, pageHead, prose, stamp } from "../components/ui";
import { crumbs } from "../content/chrome";
import { clinic } from "../content/clinic";
import { newsPage, newsPostPage as text } from "../content/news";
import { seedNews } from "../content/posts";
import type { Route } from "./+types/news-post";

export const meta = ({ params }: Route.MetaArgs) => {
  const post = seedNews.find((p) => p.id === params.id && p.published);
  if (!post) return sampleMeta("dental", { title: newsPage.meta.title, noindex: true });
  return sampleMeta("dental", {
    ...text.meta(post.title),
    slug: `news/${post.id}/`,
    description: paragraphs(post.body)[0],
  });
};

const layout =
  "mx-auto grid max-w-content grid-cols-side gap-x-18 gap-y-0 px-gutter pt-26 max-md:grid-cols-1 max-md:pt-14";
const around = "flex flex-col gap-0.5 text-14 leading-cozy";
const aroundNote = "text-12 text-ink-2";
const aroundTitle = "group-hover:underline group-hover:underline-offset-5";

export default function DentalNewsPost({ params }: Route.ComponentProps) {
  const { ready, posts } = usePublicNews();
  const index = posts.findIndex((p) => p.id === params.id);
  const post = posts[index];
  const newer = index > 0 ? posts[index - 1] : null;
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : null;

  return (
    <>
      <Header onHome={false} />
      <main>
        <div className={pageHead}>
          <Crumbs
            items={[
              { label: crumbs.home, to: clinic.paths.home },
              { label: newsPage.title, to: clinic.paths.news },
              { label: post ? post.title : text.notFound.crumb },
            ]}
          />
        </div>
        {post ? (
          <article className={layout} aria-labelledby="news-post-title">
            <p className="sticky top-8 flex flex-col items-start gap-2.5 self-start border-t border-ink pt-5 text-14 max-md:static max-md:mb-3.5 max-md:flex-row max-md:items-center max-md:border-t-0 max-md:pt-0">
              <time className={stamp} dateTime={post.date}>
                {dotDate(post.date)}
              </time>
              <NewsTag category={post.category} />
            </p>
            <div>
              <h1
                id="news-post-title"
                className={`${heading} border-t border-b border-t-ink border-b-line pt-4 pb-8 text-news leading-normal max-md:pt-5 max-md:pb-6`}
              >
                {post.title}
              </h1>
              <div className={`${prose} pt-10 pb-16 max-md:pt-7 max-md:pb-12`}>
                {keyedParagraphs(post.body).map(({ key, line }) => (
                  <p key={key} className="not-first:mt-para">
                    {line}
                  </p>
                ))}
              </div>
              <nav
                className="grid grid-cols-around items-center gap-5 border-t border-line pt-7 max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-5"
                aria-label={newsPage.title}
              >
                {newer ? (
                  <Link className={`group ${around}`} to={newsPath(newer.id)}>
                    <small className={`${aroundNote} before:content-prev`}>{text.newer}</small>
                    <span className={aroundTitle}>{newer.title}</span>
                  </Link>
                ) : (
                  <span className={around} />
                )}
                <Link
                  className="rounded-pill border border-ink px-6 py-2.5 text-14 whitespace-nowrap hover:bg-ink hover:text-white max-md:col-span-2 max-md:col-start-1 max-md:row-start-2 max-md:justify-self-center"
                  to={clinic.paths.news}
                >
                  {text.back}
                </Link>
                {older ? (
                  <Link className={`group ${around} items-end text-right`} to={newsPath(older.id)}>
                    <small className={`${aroundNote} after:content-next`}>{text.older}</small>
                    <span className={aroundTitle}>{older.title}</span>
                  </Link>
                ) : (
                  <span className={`${around} items-end text-right`} />
                )}
              </nav>
            </div>
          </article>
        ) : (
          <div className={layout}>
            {ready && (
              <div className="col-span-full pb-6">
                <h1 className={h1}>{text.notFound.text}</h1>
                <p className={`${prose} mt-4 mb-7 text-ink-2`}>{text.notFound.lead}</p>
                <Link className={btn({ line: true })} to={clinic.paths.news}>
                  {text.back}
                </Link>
              </div>
            )}
          </div>
        )}
      </main>
      <Footer onHome={false} />
      <ReserveTab />
      <MobileBar onHome={false} />
    </>
  );
}
