import { Capabilities } from "../components/home/Capabilities";
import { Hero } from "../components/home/Hero";
import { Intro } from "../components/home/Intro";
import { LatestNews } from "../components/home/LatestNews";
import { NightShift } from "../components/home/NightShift";
import { RecentWorks } from "../components/home/RecentWorks";
import { SitePage } from "../components/site/SitePage";
import { home } from "../content/home";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(home.meta);

export const handle: ChromeHandle = { text: "site" };

export default function CorpHome() {
  return (
    <SitePage>
      <Hero />
      <Intro />
      <Capabilities />
      <RecentWorks />
      <NightShift />
      <LatestNews />
    </SitePage>
  );
}
