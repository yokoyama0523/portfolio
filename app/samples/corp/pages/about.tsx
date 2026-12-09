import { History } from "../components/about/History";
import { Message } from "../components/about/Message";
import { Philosophy } from "../components/about/Philosophy";
import { Quality } from "../components/about/Quality";
import { PageHead } from "../components/site/PageHead";
import { SitePage } from "../components/site/SitePage";
import { WideImage } from "../components/site/WideImage";
import { aboutPage as page } from "../content/about";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(page.meta);

export const handle: ChromeHandle = { text: "site" };

export default function CorpAbout() {
  return (
    <SitePage>
      <PageHead title={page.title} lead={page.lead} />
      <WideImage image={page.image} alt={page.alt} priority />
      <Philosophy />
      <Message />
      <History />
      <Quality />
    </SitePage>
  );
}
