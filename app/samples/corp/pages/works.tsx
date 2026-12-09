import { PageHead } from "../components/site/PageHead";
import { SitePage } from "../components/site/SitePage";
import { WorkGrid } from "../components/works/WorkGrid";
import { worksPage as page, works } from "../content/works";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(page.meta);

export const handle: ChromeHandle = { text: "site" };

export default function CorpWorks() {
  return (
    <SitePage>
      <PageHead title={page.title} lead={page.lead} />
      <WorkGrid items={works} />
    </SitePage>
  );
}
