import { Cta } from "../components/home/Cta";
import { Flow } from "../components/home/Flow";
import { Footer } from "../components/home/Footer";
import { Header } from "../components/home/Header";
import { Hero } from "../components/home/Hero";
import { OfficeInfo } from "../components/home/OfficeInfo";
import { People } from "../components/home/People";
import { Price } from "../components/home/Price";
import { Services } from "../components/home/Services";
import { Why } from "../components/home/Why";
import { home } from "../content/home";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(home.meta);

export const handle: ChromeHandle = { text: "home" };

export default function TaxHome() {
  return (
    <>
      <Header />
      <main data-smooth-scroll>
        <Hero />
        <Why />
        <Services />
        <Price />
        <Flow />
        <People />
        <OfficeInfo />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
