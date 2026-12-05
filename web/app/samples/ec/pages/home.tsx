import { Link } from "react-router";
import { sampleMeta } from "~/samples/shared/meta";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { HeroSlides } from "../components/home/HeroSlides";
import { LookBand } from "../components/home/LookBand";
import { NewRail } from "../components/home/NewRail";
import { Promises } from "../components/home/Promises";
import { Tile } from "../components/home/Tile";
import { more, sectionTitle, textLink } from "../components/home/ui";
import { ProductCard } from "../components/ProductCard";
import { news, products } from "../content/catalog";
import { home } from "../content/home";
import { paths } from "../content/paths";
import { btn, reveal, revealChildren } from "../ui";

export const meta = () => sampleMeta("ec", home.meta);

const newest = products.filter((product) => product.isNew).slice(0, home.newCount);
const ranking = [...products].sort((a, b) => a.rank - b.rank).slice(0, home.rankingCount);
const category = (id: string) => paths.list(`cat=${id}`);

export default function EcHome() {
  return (
    <>
      <Promises />
      <Header over />
      <main>
        <HeroSlides />

        <section className="grid justify-items-center gap-6 px-gut py-intro text-center">
          <h2 className={sectionTitle}>{home.intro.title}</h2>
          <p className="text-14 leading-airy tracking-8 text-body-soft">
            {home.intro.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <Link className={`${textLink} text-13`} to={home.intro.to}>
            {home.intro.link}
          </Link>
        </section>

        <div className="grid grid-cols-two gap-4 px-4 max-md:grid-cols-one">
          {home.duo.map((item) => (
            <Tile
              key={item.id}
              to={category(item.id)}
              label={item.label}
              photo={item.image}
              tone={item.tone}
              wide
            />
          ))}
        </div>

        <section className="pt-home" aria-labelledby="basics-title">
          <h2 id="basics-title" className={`${sectionTitle} mb-title`}>
            {home.basicsTitle}
          </h2>
          <div className="grid grid-cols-four gap-4 px-4 max-md:grid-cols-two max-md:gap-2.5 max-md:px-2.5">
            {home.basics.map((item) => (
              <Tile
                key={item.id}
                to={category(item.id)}
                label={item.label}
                photo={item.image}
                tone={item.tone}
              />
            ))}
          </div>
        </section>

        <LookBand />

        <NewRail products={newest} />

        <section className="pt-home" aria-labelledby="rank-title">
          <h2 id="rank-title" className={`${sectionTitle} mb-title`}>
            {home.rankingTitle}
          </h2>
          <div
            className={`grid grid-cols-five gap-4 px-4 stagger-5 ${revealChildren} max-md:grid-cols-two max-md:gap-x-2.5 max-md:gap-y-8 max-md:px-2.5`}
          >
            {ranking.map((product, i) => (
              <ProductCard key={product.id} product={product} rank={i + 1} />
            ))}
          </div>
          <p className={more}>
            <Link className={`${textLink} text-13`} to={paths.list("sort=rank")}>
              {home.seeAll}
            </Link>
          </p>
        </section>

        <section
          className={`mx-4 mt-home grid justify-items-center gap-5 bg-mist px-gut py-member text-center max-md:mx-2.5 ${reveal}`}
        >
          <h2 className={sectionTitle}>{home.member.title}</h2>
          <p className="max-w-offer text-13 leading-prose text-balance text-body-soft">
            {home.member.before}
            <code className="palt-tnum mx-1.5 border border-ink px-2.5 py-0.5 font-display text-15 tracking-12">
              {home.member.code}
            </code>
            {home.member.after}
          </p>
          <Link className={`${btn()} mt-2`} to={paths.account("register")}>
            {home.member.button}
          </Link>
        </section>

        <section className="mx-auto max-w-news px-gut pt-home" aria-labelledby="news-title">
          <h2 id="news-title" className={`${sectionTitle} mb-8`}>
            {home.newsTitle}
          </h2>
          <ul>
            {news.map((item) => (
              <li
                key={item.iso}
                className={`grid grid-cols-news gap-4 border-t border-line py-4.5 text-13 tracking-6 last:border-b max-md:grid-cols-one max-md:gap-0.5 ${reveal}`}
              >
                <time className="text-mute" dateTime={item.iso}>
                  {item.date}
                </time>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
