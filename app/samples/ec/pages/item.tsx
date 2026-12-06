import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { image } from "../assets";
import { Breadcrumb } from "../components/Breadcrumb";
import { Header } from "../components/Header";
import { Img } from "../components/Img";
import { type Added, MiniCart } from "../components/item/MiniCart";
import { Purchase } from "../components/item/Purchase";
import { SizeGuide } from "../components/item/SizeGuide";
import { Measurements } from "../components/Measurements";
import { ProductCard } from "../components/ProductCard";
import { WishButton } from "../components/WishButton";
import { type Product, products } from "../content/catalog";
import { itemPage as text } from "../content/item";
import { paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { useHydrated } from "../lib/useHydrated";
import { categoryName } from "../store/filter";
import { productById, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { grid, lineLink, sec, secHead, secTitle, title, wrap } from "../ui";
import type { Route } from "./+types/item";

export const meta = ({ params }: Route.MetaArgs) => {
  const product = productById[params.id];
  return product
    ? pageMeta({ title: text.title(product.name), slug: `item/${product.id}/` })
    : pageMeta({ title: text.notFound.title, noindex: true });
};

const wishClasses = {
  root: "mt-2 flex h-12 w-full items-center justify-center gap-2 border border-line text-12 tracking-8 transition-line duration-300 hover:border-ink",
  icon: "size-4.5",
  on: "fill-ink",
};
const summary = "flex cursor-pointer list-none justify-between py-4 text-12.5 tracking-8";
const panel = "pb-5 text-12.5 leading-cozy text-body-soft";

function Toggle() {
  return (
    <>
      <span className="font-normal text-mute group-open:hidden">+</span>
      <span className="hidden font-normal text-mute group-open:inline">−</span>
    </>
  );
}

function ItemView({ product }: { product: Product }) {
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  const askedColor = hydrated ? params.get("c") : null;
  const initialColor = Math.max(
    0,
    product.variants.findIndex((variant) => variant.color === askedColor),
  );
  const [colorIndex, setColorIndex] = useState(initialColor);
  const [size, setSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0] : null,
  );
  const [soldOutNotice, setSoldOutNotice] = useState(false);
  const [guide, setGuide] = useState(false);
  const [added, setAdded] = useState<Added | null>(null);
  const [miniOpen, setMiniOpen] = useState(false);
  const { loaded, cart, recent, viewed, wish } = useShop();
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const recentAtOpen = useRef(recent);
  recentAtOpen.current = recent;

  useEffect(() => {
    if (!loaded) return;
    setRecentIds(recentAtOpen.current.filter((id) => id !== product.id));
    viewed(product.id);
  }, [loaded, product.id, viewed]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setGuide(false);
      setMiniOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const variant = product.variants[colorIndex];
  const related = products.filter(
    (other) => other.category === product.category && other.id !== product.id,
  );

  const chooseColor = (index: number) => {
    setColorIndex(index);
    setSize(product.sizes.length === 1 ? product.sizes[0] : null);
    setSoldOutNotice(false);
    setParams({ c: product.variants[index].color }, { replace: true, preventScrollReset: true });
  };
  const add = () => {
    if (!size) return;
    cart.add(product.id, variant.color, size, 1);
    setAdded({ colorIndex, size, quantity: 1 });
    setMiniOpen(true);
  };

  return (
    <>
      <Header />
      <main className="pb-foot">
        <div className="grid grid-cols-item items-start max-md:grid-cols-one">
          <div className="grid grid-cols-two gap-1 max-md:grid-flow-col max-md:grid-cols-none max-md:auto-cols-photo max-md:overflow-x-auto max-md:scrollbar-none max-md:snap-x max-md:snap-mandatory max-md:webkit-scrollbar:hidden">
            {variant.images.map((name, i) => (
              <figure
                key={name}
                className="aspect-3/4 overflow-hidden bg-stone last:odd:col-span-full max-md:snap-start max-md:last:odd:col-span-1"
              >
                <Img
                  className="size-full object-cover"
                  image={image(name)}
                  alt={text.imageAlt(product.name, variant.color, i + 1)}
                  priority={i < 2}
                />
              </figure>
            ))}
          </div>
          <div className="sticky top-17 px-lay pb-14 max-md:static max-md:px-gut">
            <div className="mx-auto max-w-buy">
              <Breadcrumb
                items={[
                  {
                    label: categoryName(product.category),
                    to: paths.list(`cat=${product.category}`),
                  },
                  { label: product.name },
                ]}
              />
              <p className="mt-10 font-en text-10 tracking-20 text-mute max-md:mt-6">
                {product.isNew ? text.isNew : categoryName(product.category)}
              </p>
              <h1 className="mt-3 font-en text-buy leading-relaxed font-normal tracking-16 uppercase">
                {product.name}
              </h1>
              <p className="mt-2 font-en text-14 tracking-4">
                {yen(product.price)}
                <small className="ml-1.5 font-f text-10.5 text-mute">{text.taxIncluded}</small>
              </p>
              <Purchase
                product={product}
                colorIndex={colorIndex}
                size={size}
                soldOutNotice={soldOutNotice}
                onColor={chooseColor}
                onSize={(option) => {
                  setSize(option);
                  setSoldOutNotice(false);
                }}
                onSoldOut={() => setSoldOutNotice(true)}
                onAdd={add}
                onGuide={() => setGuide(true)}
              />
              <WishButton id={product.id} classes={wishClasses}>
                <span>{wish.has(product.id) ? text.wishAdded : text.wishAdd}</span>
              </WishButton>
              <ul className="mt-6 grid gap-1.5 text-11.5 leading-relaxed text-mute">
                {text.services.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <div className="mt-8 border-t border-line">
                <details className="group border-b border-line" open>
                  <summary className={summary}>
                    {text.sections.description}
                    <Toggle />
                  </summary>
                  <div className={panel}>{product.description}</div>
                </details>
                <details className="group border-b border-line">
                  <summary className={summary}>
                    {text.sections.material}
                    <Toggle />
                  </summary>
                  <div className={panel}>
                    {text
                      .materialLines(product.material, product.madeIn, product.care)
                      .map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br />}
                          {line}
                        </span>
                      ))}
                  </div>
                </details>
                <details className="group border-b border-line">
                  <summary className={summary}>
                    {text.sections.measurements}
                    <Toggle />
                  </summary>
                  <div className={panel}>
                    <Measurements product={product} />
                  </div>
                </details>
                <details className="group border-b border-line">
                  <summary className={summary}>
                    {text.sections.delivery}
                    <Toggle />
                  </summary>
                  <div className={panel}>
                    {text.delivery[0]}
                    <br />
                    {text.delivery[1]}
                    <Link className={lineLink} to={text.deliveryLink.to}>
                      {text.deliveryLink.label}
                    </Link>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
        <div className={wrap}>
          <section className={sec}>
            <div className={secHead}>
              <h2 className={secTitle}>{text.relatedTitle}</h2>
            </div>
            <div className={grid}>
              {related.slice(0, text.relatedCount).map((other) => (
                <ProductCard key={other.id} product={other} />
              ))}
            </div>
          </section>
          {recentIds.length > 0 && (
            <section className={sec}>
              <div className={secHead}>
                <h2 className={secTitle}>{text.recentTitle}</h2>
              </div>
              <div className={grid}>
                {recentIds.slice(0, text.recentCount).map((id) => (
                  <ProductCard key={id} product={productById[id]} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <SizeGuide product={product} open={guide} onClose={() => setGuide(false)} />
      <MiniCart
        product={product}
        added={added}
        open={miniOpen}
        onClose={() => setMiniOpen(false)}
      />
    </>
  );
}

export default function EcItem({ params }: Route.ComponentProps) {
  const product = productById[params.id];
  if (!product) {
    return (
      <>
        <Header />
        <main className={`${wrap} pb-foot`}>
          <h1 className={title}>{text.notFound.text}</h1>
          <Link to={paths.list()}>{text.notFound.back}</Link>
        </main>
      </>
    );
  }
  return <ItemView key={product.id} product={product} />;
}
