import { sampleMeta } from "~/samples/shared/meta";
import { Concept } from "../components/home/Concept";
import { Gallery } from "../components/home/Gallery";
import { Header } from "../components/home/Header";
import { Hero } from "../components/home/Hero";
import { Menu } from "../components/home/Menu";
import { Shop } from "../components/home/Shop";
import { Stylists } from "../components/home/Stylists";
import { home } from "../content/home";
import { salon } from "../content/salon";
import { wide } from "../ui";

export const meta = () => sampleMeta("salon", home.meta);

export const handle = { root: "palt text-12.5 leading-loose font-normal" };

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
        <div className={`${wide} text-16 tracking-n3 text-ink`}>{salon.name}</div>
        <div>{home.footer}</div>
      </footer>
    </>
  );
}
