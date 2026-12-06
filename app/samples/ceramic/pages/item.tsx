import { Fragment } from "react";
import { Link } from "react-router";
import { CartDrawer } from "../components/CartDrawer";
import { Img } from "../components/Img";
import { Gallery } from "../components/item/Gallery";
import { Header } from "../components/item/Header";
import { Purchase } from "../components/item/Purchase";
import { Latin } from "../components/Latin";
import { Notice } from "../components/Notice";
import { PieceNo } from "../components/PieceNo";
import { Price } from "../components/Price";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../components/ui/breadcrumb";
import { home } from "../content/home";
import { itemPage } from "../content/item";
import { FEW_STOCK, isItemId, itemIds, items, store, yen } from "../content/store";
import { pageMeta } from "../lib/meta";
import { cn } from "../lib/utils";
import type { Route } from "./+types/item";

export const handle = { root: "leading-prose" };

export const meta = ({ params }: Route.MetaArgs) =>
  isItemId(params.id)
    ? pageMeta({
        title: itemPage.title(items[params.id].name),
        slug: `item/${params.id}/`,
      })
    : pageMeta({ title: itemPage.notFound.title, noindex: true });

function NotFound() {
  return (
    <Notice title={itemPage.notFound.text}>
      <Link to={store.paths.pieces}>{itemPage.notFound.back}</Link>
    </Notice>
  );
}

export default function CeramicItem({ params }: Route.ComponentProps) {
  const { id } = params;
  if (!isItemId(id)) return <NotFound />;
  const item = items[id];
  const related = itemIds.filter((other) => other !== id).slice(0, itemPage.relatedCount);
  const crumbs = [
    { to: store.paths.home, label: store.name },
    { to: store.paths.pieces, label: itemPage.piecesLabel },
  ];
  return (
    <>
      <Header />
      <Breadcrumb aria-label={itemPage.crumbLabel} className="px-gut">
        <BreadcrumbList className="gap-0 text-11 tracking-16 text-sumi-2 sm:gap-0">
          {crumbs.map((crumb) => (
            <Fragment key={crumb.to}>
              <BreadcrumbItem>
                <BreadcrumbLink asChild className="hover:text-sumi-2 hover:underline">
                  <Link to={crumb.to}>{crumb.label}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="whitespace-pre">
                {itemPage.crumbSeparator}
              </BreadcrumbSeparator>
            </Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage className="font-light text-sumi-2">{item.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <main>
        <section className="grid grid-cols-item items-start gap-item px-gut pt-10 pb-20 max-md:grid-cols-one">
          <Gallery key={id} images={[item.image, ...itemPage.extraImages]} alt={item.name} />
          <div className="sticky top-6 max-md:static">
            <div className="flex items-start gap-7 max-md:items-baseline">
              <PieceNo no={item.no} scale="detail" />
              <h1 className="vertical font-min text-h1 leading-tight font-normal tracking-22 whitespace-nowrap max-md:horizontal max-md:whitespace-normal">
                {item.name}
                <Latin className="ml-em pt-sub">{item.en}</Latin>
              </h1>
            </div>
            <div className="max-w-text">
              <Price
                price={item.price}
                note={itemPage.taxIncluded}
                scale="detail"
                className="mt-5.5 mb-1"
              />
              <div
                className={cn(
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
                    className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-104"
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
        <div className="font-min text-18 tracking-30 text-sumi">{store.name}</div>
        <div>{home.footer.copy}</div>
      </footer>
      <CartDrawer />
    </>
  );
}
