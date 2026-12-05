import { Link } from "react-router";
import { cx } from "~/samples/shared/cx";
import { Img } from "~/samples/shared/Img";
import { sampleMeta } from "~/samples/shared/meta";
import { CartDrawer } from "../components/CartDrawer";
import { Gallery } from "../components/item/Gallery";
import { Header } from "../components/item/Header";
import { Purchase } from "../components/item/Purchase";
import { home } from "../content/home";
import { itemPage } from "../content/item";
import { FEW_STOCK, isItemId, itemIds, items, store, yen } from "../content/store";
import { kan, latin, legacy, legacyTitle, logo, photo, tax } from "../ui";
import type { Route } from "./+types/item";

export const handle = { root: "leading-prose" };

export const meta = ({ params }: Route.MetaArgs) =>
  isItemId(params.id)
    ? sampleMeta("ceramic", {
        title: itemPage.title(items[params.id].name),
        slug: `item/${params.id}/`,
      })
    : sampleMeta("ceramic", { title: itemPage.notFound.title, noindex: true });

function NotFound() {
  return (
    <main className={legacy}>
      <h1 className={legacyTitle}>{itemPage.notFound.text}</h1>
      <Link to={store.paths.pieces}>{itemPage.notFound.back}</Link>
    </main>
  );
}

export default function CeramicItem({ params }: Route.ComponentProps) {
  const { id } = params;
  if (!isItemId(id)) return <NotFound />;
  const item = items[id];
  const related = itemIds.filter((other) => other !== id).slice(0, itemPage.relatedCount);
  return (
    <>
      <Header />
      <nav className="px-gut text-11 tracking-16 text-sumi-2" aria-label={itemPage.crumbLabel}>
        <Link className="hover:underline" to={store.paths.home}>
          {store.name}
        </Link>
        {itemPage.crumbSeparator}
        <Link className="hover:underline" to={store.paths.pieces}>
          {itemPage.piecesLabel}
        </Link>
        {itemPage.crumbSeparator}
        <span aria-current="page">{item.name}</span>
      </nav>
      <main>
        <section className="grid grid-cols-item items-start gap-item px-gut pt-10 pb-20 max-md:grid-cols-one">
          <Gallery key={id} images={[item.image, ...itemPage.extraImages]} alt={item.name} />
          <div className="sticky top-6 max-md:static">
            <div className="flex items-start gap-7 max-md:items-baseline">
              <div className={`${kan} pb-5.5 text-24`}>{item.no}</div>
              <h1 className="vertical font-min text-h1 leading-tight font-normal tracking-22 whitespace-nowrap max-md:horizontal max-md:whitespace-normal">
                {item.name}
                <small className={`${latin} ml-em pt-sub`}>{item.en}</small>
              </h1>
            </div>
            <div className="max-w-text">
              <div className="mt-5.5 mb-1 font-min text-28 tracking-6">
                {item.price.toLocaleString("ja-JP")}
                <small className={`${tax} text-11`}>{itemPage.taxIncluded}</small>
              </div>
              <div
                className={cx(
                  "mb-5 text-11.5 tracking-14",
                  item.stock <= FEW_STOCK ? "text-ai" : "text-sumi-2",
                )}
              >
                {itemPage.stock(item.stock)}
              </div>
              <Purchase key={id} id={id} />
              <p className="mb-para">{item.long}</p>
              <dl className="mb-5 grid grid-cols-terms gap-x-3.5 gap-y-1 border-t border-line pt-4 text-12">
                <dt className="text-sumi-2">{itemPage.terms.maker}</dt>
                <dd>{item.maker}</dd>
                <dt className="text-sumi-2">{itemPage.terms.size}</dt>
                <dd>{item.size}</dd>
                <dt className="text-sumi-2">{itemPage.terms.weight}</dt>
                <dd>{item.weight}</dd>
                <dt className="text-sumi-2">{itemPage.terms.delivery}</dt>
                <dd>{itemPage.delivery}</dd>
              </dl>
              <p className="mb-para border-t border-line pt-3.5 text-12 text-sumi-2">
                {itemPage.carePrefix}
                {item.care}
              </p>
            </div>
          </div>
        </section>
        <section className="px-gut pb-25">
          <h2 className="mb-7 font-min text-20 font-normal tracking-24">{itemPage.related}</h2>
          <div className="grid grid-cols-five gap-4.5 max-md:grid-cols-two">
            {related.map((other) => (
              <Link key={other} to={store.paths.item(other)} className="group">
                <div className="aspect-square overflow-hidden bg-ash">
                  <Img
                    image={items[other].image}
                    className={`${photo} transition-transform duration-1000 ease-soft group-hover:scale-104`}
                  />
                </div>
                <b className="mt-2.5 block font-min text-14 leading-normal font-normal tracking-16">
                  {items[other].name}
                </b>
                <small className="text-11 text-sumi-2">{yen(items[other].price)}</small>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-line px-gut pt-12 pb-16 text-11 tracking-16 text-sumi-2">
        <div className={`${logo} text-18 text-sumi`}>{store.name}</div>
        <div>{home.footer.copy}</div>
      </footer>
      <CartDrawer />
    </>
  );
}
