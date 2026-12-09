import { NewsList } from "../components/site/NewsList";
import { PageHead } from "../components/site/PageHead";
import { SitePage } from "../components/site/SitePage";
import { news, newsPage as page } from "../content/news";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(page.meta);

export const handle: ChromeHandle = { text: "site" };

export default function CorpNews() {
  return (
    <SitePage>
      <PageHead title={page.title} lead={page.lead} />
      <div className="px-gut pb-sec lg:grid lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-5">
          <NewsList items={news} />
        </div>
      </div>
    </SitePage>
  );
}
