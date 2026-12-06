import { Link } from "react-router";
import { Header } from "../components/Header";
import { Band } from "../components/home/Band";
import { Editorial } from "../components/home/Editorial";
import { Hero } from "../components/home/Hero";
import { LookBand } from "../components/home/LookBand";
import { Notice } from "../components/home/Notice";
import { Rail } from "../components/home/Rail";
import { Services } from "../components/home/Services";
import { Tile } from "../components/home/Tile";
import { more, sectionHead, sectionTitle, textLink } from "../components/home/ui";
import { ProductCard } from "../components/ProductCard";
import { products } from "../content/catalog";
import { home } from "../content/home";
import { paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { categoryName } from "../store/filter";
import { reveal, revealChildren } from "../ui";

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
          <h2 className={`text-16 font-light tracking-30 ${reveal}`}>{home.intro.title}</h2>
          <p className={`text-12.5 leading-airy tracking-8 text-body-soft ${reveal}`}>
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
            <p className={more}>
              <Link className={textLink} to={paths.list("new=1")}>
                {home.seeAll}
              </Link>
            </p>
          }
        >
          {newest.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Rail>

        <Band />

        <section className="pt-home" aria-labelledby="categories-title">
          <div className={sectionHead}>
            <h2 id="categories-title" className={sectionTitle}>
              {home.categoriesTitle}
            </h2>
          </div>
          <div
            className={`grid grid-cols-four gap-2 px-2 stagger-4 ${revealChildren} max-md:grid-cols-two max-md:gap-y-8`}
          >
            {home.categories.map((item) => (
              <Tile
                key={item.id}
                to={paths.list(`cat=${item.id}`)}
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
