import { sampleMeta } from "~/samples/shared/meta";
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

export const meta = () => sampleMeta("house", home.meta);

export const handle = { root: "palt text-13 leading-prose font-normal" };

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
