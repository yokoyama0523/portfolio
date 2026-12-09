import { Missing } from "../components/site/Missing";
import { PageHead } from "../components/site/PageHead";
import { SitePage } from "../components/site/SitePage";
import { NextWork } from "../components/works/NextWork";
import { WorkStory } from "../components/works/WorkStory";
import { nav } from "../content/nav";
import { paths, slugs } from "../content/paths";
import { site } from "../content/site";
import { works, worksPage } from "../content/works";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import type { Route } from "./+types/work";

const findWork = (slug: string | undefined) => works.findIndex((work) => work.slug === slug);

export const meta = ({ params }: Route.MetaArgs) => {
  const work = works[findWork(params.slug)];
  if (!work) return pageMeta({ title: nav.missing.title, noindex: true });
  return pageMeta({
    title: `${work.title}｜${worksPage.title}｜${site.name}`,
    description: work.summary,
    slug: slugs.work(work.slug),
  });
};

export const handle: ChromeHandle = { text: "site" };

export default function CorpWork({ params }: Route.ComponentProps) {
  const index = findWork(params.slug);
  const work = works[index];
  if (!work) {
    return (
      <SitePage>
        <Missing />
      </SitePage>
    );
  }
  return (
    <SitePage>
      <PageHead title={work.title} trail={[{ label: worksPage.title, to: paths.works }]} />
      <WorkStory work={work} />
      <NextWork work={works[(index + 1) % works.length]} />
    </SitePage>
  );
}
