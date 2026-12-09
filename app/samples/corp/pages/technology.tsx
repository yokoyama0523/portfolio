import { PageHead } from "../components/site/PageHead";
import { SitePage } from "../components/site/SitePage";
import { Capability } from "../components/technology/Capability";
import { Flow } from "../components/technology/Flow";
import { TechIndex } from "../components/technology/TechIndex";
import { technologyPage as page } from "../content/technology";
import { useActiveSection } from "../hooks/useActiveSection";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(page.meta);

export const handle: ChromeHandle = { text: "site" };

const ids = page.capabilities.map((item) => item.id);

export default function CorpTechnology() {
  const active = useActiveSection(ids);
  return (
    <SitePage>
      <PageHead title={page.title} lead={page.lead} />
      <div className="grid gap-12 px-gut pb-sec lg:grid-cols-12">
        <TechIndex active={active} />
        <div className="grid gap-sec lg:col-span-9">
          {page.capabilities.map((item) => (
            <Capability key={item.id} item={item} />
          ))}
        </div>
      </div>
      <Flow />
    </SitePage>
  );
}
