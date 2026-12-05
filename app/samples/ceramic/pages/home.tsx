import { sampleMeta } from "~/samples/shared/meta";
import { CartDrawer } from "../components/CartDrawer";
import { Care } from "../components/home/Care";
import { Gift } from "../components/home/Gift";
import { Guide } from "../components/home/Guide";
import { Header } from "../components/home/Header";
import { Hero } from "../components/home/Hero";
import { Makers } from "../components/home/Makers";
import { Pieces } from "../components/home/Pieces";
import { home } from "../content/home";
import { store } from "../content/store";
import { logo } from "../ui";

export const meta = () => sampleMeta("ceramic", home.meta);

export default function CeramicHome() {
  return (
    <>
      <Header />
      <main data-smooth-scroll>
        <Hero />
        <Pieces />
        <Makers />
        <Care />
        <Gift />
        <Guide />
      </main>
      <footer className="flex flex-wrap justify-between gap-x-10 gap-y-4 border-t border-line px-gut pt-14 pb-16 text-11 tracking-16 text-sumi-2">
        <div className={`${logo} text-18 text-sumi`}>{store.name}</div>
        <nav aria-label={home.footer.navLabel} className="flex flex-wrap gap-5.5">
          {home.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div>{home.footer.copy}</div>
      </footer>
      <CartDrawer />
    </>
  );
}
