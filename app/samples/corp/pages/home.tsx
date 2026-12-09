import { useRef } from "react";
import { About } from "../components/home/About";
import { Biz } from "../components/home/Biz";
import { Contact } from "../components/home/Contact";
import { Equip } from "../components/home/Equip";
import { Footer } from "../components/home/Footer";
import { Header } from "../components/home/Header";
import { Hero } from "../components/home/Hero";
import { Materials } from "../components/home/Materials";
import { Tech } from "../components/home/Tech";
import { Works } from "../components/home/Works";
import { home } from "../content/home";
import { useScrolledPast } from "../hooks/useScrolledPast";
import { useTucked } from "../hooks/useTucked";
import { LatheStage } from "../lathe/LatheStage";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(home.meta);

export const handle: ChromeHandle = { text: "home" };

const HEADER_HEIGHT = 70;

export default function CorpHome() {
  const hero = useRef<HTMLElement>(null);
  const solid = useScrolledPast(hero, HEADER_HEIGHT);
  const tucked = useTucked(hero, HEADER_HEIGHT);
  return (
    <>
      <Header solid={solid} tucked={tucked} />
      <main data-smooth-scroll>
        <Hero ref={hero} stage={<LatheStage />} />
        <Materials />
        <Biz />
        <Tech />
        <Equip />
        <Works />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
