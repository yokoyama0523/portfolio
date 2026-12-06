import { Header } from "../components/Header";
import { Band } from "../components/home/Band";
import { Editorial } from "../components/home/Editorial";
import { Hero } from "../components/home/Hero";
import { LookBand } from "../components/home/LookBand";
import { Notice } from "../components/home/Notice";
import { Rail } from "../components/home/Rail";
import { SectionHead } from "../components/home/SectionHead";
import { Services } from "../components/home/Services";
import { TextLink } from "../components/home/TextLink";
import { Tile } from "../components/home/Tile";
import { ProductCard } from "../components/ProductCard";
import { products } from "../content/catalog";
import { home } from "../content/home";
import { newArrivals, paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { categoryName } from "../store/filter";

export const meta = () => pageMeta(home.meta);

const newest = products.filter((product) => product.isNew);

export default function EcHome() {
  return (
    <>
      <Notice />
      <Header over />
      <main className="pb-foot">
        <Hero />

        <section className="grid justify-items-center gap-7 px-gut py-intro text-center">
          <h2 className="reveal text-16 font-light tracking-30">{home.intro.title}</h2>
          <p className="reveal text-12.5 leading-airy tracking-8 text-body-soft">
            {home.intro.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </section>

        <Editorial />

        <Rail
          id="new"
          title={home.newTitle}
          footer={
            <p className="mt-14 text-center">
              <TextLink to={paths.list(newArrivals)}>{home.seeAll}</TextLink>
            </p>
          }
        >
          {newest.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Rail>

        <Band />

        <section className="pt-home" aria-labelledby="categories-title">
          <SectionHead id="categories-title" title={home.categoriesTitle} />
          <div className="reveal-children grid grid-cols-four gap-2 px-2 stagger-4 max-md:grid-cols-two max-md:gap-y-8">
            {home.categories.map((item) => (
              <Tile
                key={item.id}
                to={paths.list(item.id)}
                label={categoryName(item.id)}
                photo={item.image}
              />
            ))}
          </div>
        </section>

        <LookBand />

        <Services />
      </main>
    </>
  );
}
