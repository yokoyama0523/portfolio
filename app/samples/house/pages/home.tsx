import { Company } from "../components/home/Company";
import { Flow } from "../components/home/Flow";
import { Footer } from "../components/home/Footer";
import { Header } from "../components/home/Header";
import { Hero } from "../components/home/Hero";
import { Open } from "../components/home/Open";
import { Perf } from "../components/home/Perf";
import { Think } from "../components/home/Think";
import { Works } from "../components/home/Works";
import { home } from "../content/home";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(home.meta);

export const handle: ChromeHandle = { text: "home" };

export default function HouseHome() {
  return (
    <>
      <Header />
      <main data-smooth-scroll>
        <Hero />
        <Works />
        <Think />
        <Flow />
        <Perf />
        <Open />
        <Company />
      </main>
      <Footer />
    </>
  );
}
