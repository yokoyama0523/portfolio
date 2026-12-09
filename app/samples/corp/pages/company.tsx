import { Access } from "../components/company/Access";
import { Equipment } from "../components/company/Equipment";
import { Profile } from "../components/company/Profile";
import { PageHead } from "../components/site/PageHead";
import { SitePage } from "../components/site/SitePage";
import { companyPage as page } from "../content/company";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(page.meta);

export const handle: ChromeHandle = { text: "site" };

export default function CorpCompany() {
  return (
    <SitePage>
      <PageHead title={page.title} lead={page.lead} />
      <Profile />
      <Equipment />
      <Access />
    </SitePage>
  );
}
