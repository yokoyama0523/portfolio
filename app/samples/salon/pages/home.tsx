import { Concept } from "../components/home/Concept";
import { Gallery } from "../components/home/Gallery";
import { Header } from "../components/home/Header";
import { Hero } from "../components/home/Hero";
import { Menu } from "../components/home/Menu";
import { Shop } from "../components/home/Shop";
import { Stylists } from "../components/home/Stylists";
import { home } from "../content/home";
import { salon } from "../content/salon";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(home.meta);

export const handle: ChromeHandle = { text: "home" };

export default function SalonHome() {
  return (
    <>
      <Header />
      <main data-smooth-scroll>
        <Hero />
        <Concept />
        <Menu />
        <Stylists />
        <Gallery />
        <Shop />
      </main>
      <footer className="flex flex-wrap justify-between gap-x-10 gap-y-4 px-gut pt-9 pb-22.5 text-11 text-mute">
        <div className="font-en font-stretch-125% font-bold text-16 tracking-n3 text-ink">
          {salon.name}
        </div>
        <div>{home.footer}</div>
      </footer>
    </>
  );
}
