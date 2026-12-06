import type { ComponentProps } from "react";
import { Link } from "react-router";
import { Crumbs } from "../components/Crumbs";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Heading } from "../components/Heading";
import { MobileBar } from "../components/MobileBar";
import { NewsTag } from "../components/NewsTag";
import { PillButton } from "../components/PillButton";
import { Prose } from "../components/Prose";
import { ReserveTab } from "../components/ReserveTab";
import { Stamp } from "../components/Stamp";
import { crumbs } from "../content/chrome";
import { clinic } from "../content/clinic";
import { newsPage, newsPostPage as text } from "../content/news";
import { seedNews } from "../content/posts";
import { pageMeta } from "../lib/meta";
import { cn } from "../lib/utils";
import { dotDate, keyedParagraphs, newsPath, paragraphs, usePublicNews } from "../store/news";
import type { Route } from "./+types/news-post";

export const meta = ({ params }: Route.MetaArgs) => {
  const post = seedNews.find((p) => p.id === params.id && p.published);
  if (!post) return pageMeta({ title: newsPage.meta.title, noindex: true });
  return pageMeta({
    ...text.meta(post.title),
    slug: `news/${post.id}/`,
    description: paragraphs(post.body)[0],
  });
};

type Around = { id: string; title: string };

function AroundLink({
  post,
  label,
  older,
}: {
  post: Around | null;
  label: string;
  older: boolean;
}) {
  if (!post) return <span />;
  return (
    <Link
      className={cn(
        "group flex flex-col gap-0.5 text-14 leading-cozy",
        older && "items-end text-right",
      )}
      to={newsPath(post.id)}
    >
      <small
        className={cn("text-12 text-ink-2", older ? "after:content-next" : "before:content-prev")}
      >
        {label}
      </small>
      <span className="group-hover:underline group-hover:underline-offset-5">{post.title}</span>
    </Link>
  );
}

function PostLayout({
  as: Tag = "div",
  children,
  ...props
}: ComponentProps<"div"> & { as?: "div" | "article" }) {
  return (
    <Tag
      className="mx-auto grid max-w-content grid-cols-side gap-x-18 gap-y-0 px-gutter pt-26 max-md:grid-cols-1 max-md:pt-14"
      {...props}
    >
      {children}
    </Tag>
  );
}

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
        <div className="mx-auto max-w-content px-gutter pt-6">
          <Crumbs
            items={[
              { label: crumbs.home, to: clinic.paths.home },
              { label: newsPage.title, to: clinic.paths.news },
              { label: post ? post.title : text.notFound.crumb },
            ]}
          />
        </div>
        {post ? (
          <PostLayout as="article" aria-labelledby="news-post-title">
            <p className="sticky top-8 flex flex-col items-start gap-2.5 self-start border-t border-ink pt-5 text-14 max-md:static max-md:mb-3.5 max-md:flex-row max-md:items-center max-md:border-t-0 max-md:pt-0">
              <Stamp dateTime={post.date}>{dotDate(post.date)}</Stamp>
              <NewsTag category={post.category} />
            </p>
            <div>
              <Heading
                as="h1"
                size="free"
                id="news-post-title"
                className="border-t border-b border-t-ink border-b-line pt-4 pb-8 text-news leading-normal max-md:pt-5 max-md:pb-6"
              >
                {post.title}
              </Heading>
              <Prose as="div" className="pt-10 pb-16 max-md:pt-7 max-md:pb-12">
                {keyedParagraphs(post.body).map(({ key, line }) => (
                  <p key={key} className="not-first:mt-para">
                    {line}
                  </p>
                ))}
              </Prose>
              <nav
                className="grid grid-cols-around items-center gap-5 border-t border-line pt-7 max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-5"
                aria-label={newsPage.title}
              >
                <AroundLink post={newer} label={text.newer} older={false} />
                <PillButton
                  asChild
                  tone="line"
                  size="sm"
                  className="max-md:col-span-2 max-md:col-start-1 max-md:row-start-2 max-md:justify-self-center"
                >
                  <Link to={clinic.paths.news}>{text.back}</Link>
                </PillButton>
                <AroundLink post={older} label={text.older} older />
              </nav>
            </div>
          </PostLayout>
        ) : (
          <PostLayout>
            {ready && (
              <div className="col-span-full pb-6">
                <Heading as="h1" size="h1">
                  {text.notFound.text}
                </Heading>
                <Prose className="mt-4 mb-7 text-ink-2">{text.notFound.lead}</Prose>
                <PillButton asChild tone="line">
                  <Link to={clinic.paths.news}>{text.back}</Link>
                </PillButton>
              </div>
            )}
          </PostLayout>
        )}
      </main>
      <Footer onHome={false} />
      <ReserveTab />
      <MobileBar onHome={false} />
    </>
  );
}
