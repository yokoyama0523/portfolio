import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Img } from "~/samples/shared/Img";
import { sampleMeta } from "~/samples/shared/meta";
import { useHydrated } from "~/samples/shared/useHydrated";
import { image } from "../assets";
import { Breadcrumb } from "../components/Breadcrumb";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { type Added, MiniCart } from "../components/item/MiniCart";
import { Purchase } from "../components/item/Purchase";
import { Reviews } from "../components/item/Reviews";
import { SizeGuide } from "../components/item/SizeGuide";
import { Measurements } from "../components/Measurements";
import { ProductCard } from "../components/ProductCard";
import { WishButton } from "../components/WishButton";
import { type Product, products } from "../content/catalog";
import { itemPage as text } from "../content/item";
import { paths } from "../content/paths";
import { categoryName } from "../store/filter";
import { productById, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { grid, lineLink, sec, secHead, secTitle, title, wrap } from "../ui";
import type { Route } from "./+types/item";

export const meta = ({ params }: Route.MetaArgs) => {
  const product = productById[params.id];
  return product
    ? sampleMeta("ec", { title: text.title(product.name), slug: `item/${product.id}/` })
    : sampleMeta("ec", { title: text.notFound.title, noindex: true });
};

const wishClasses = {
  root: "mt-2.5 flex h-11 w-full items-center justify-center gap-2 border border-line text-12.5",
  icon: "size-4.5",
  on: "fill-ink",
};
const summary = "flex cursor-pointer list-none justify-between py-3.5 text-13 font-medium";
const panel = "pb-4 text-12.5 text-body-soft";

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
  const [quantity, setQuantity] = useState(1);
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
    cart.add(product.id, variant.color, size, quantity);
    setAdded({ colorIndex, size, quantity });
    setMiniOpen(true);
  };

  return (
    <>
      <Header />
      <main className={wrap}>
        <Breadcrumb
          items={[
            { label: categoryName(product.category), to: paths.list(`cat=${product.category}`) },
            { label: product.name },
          ]}
        />
        <div className="mt-3 grid grid-cols-item items-start gap-lay max-md:grid-cols-one">
          <div className="grid grid-cols-two gap-1">
            {variant.images.map((name, i) => (
              <figure
                key={name}
                className={`overflow-hidden bg-bg ${i === 0 ? "col-span-full aspect-4/5 max-md:aspect-3/4" : "aspect-3/4"}`}
              >
                <Img
                  className="size-full object-cover"
                  image={image(name)}
                  alt={text.imageAlt(product.name, variant.color, i + 1)}
                  priority={i === 0}
                />
              </figure>
            ))}
          </div>
          <div className="sticky top-21 max-md:static">
            <div className="text-11.5 text-mute">
              {categoryName(product.category)}
              {text.separator}
              {product.madeIn}
            </div>
            <h1 className="text-buy leading-relaxed font-medium tracking-3">{product.name}</h1>
            <div className="mt-2.5 mb-4.5 text-22 font-medium">
              {product.sale ? (
                <>
                  <s className="mr-2 text-15 font-normal text-mute">{yen(product.price)}</s>
                  <span className="text-sale">{yen(product.sale)}</span>
                </>
              ) : (
                yen(product.price)
              )}
              <small className="ml-1.5 text-11 font-normal text-mute">税込</small>
            </div>
            <Purchase
              product={product}
              colorIndex={colorIndex}
              size={size}
              quantity={quantity}
              soldOutNotice={soldOutNotice}
              onColor={chooseColor}
              onSize={(option) => {
                setSize(option);
                setSoldOutNotice(false);
              }}
              onQuantity={setQuantity}
              onSoldOut={() => setSoldOutNotice(true)}
              onAdd={add}
              onGuide={() => setGuide(true)}
            />
            <WishButton id={product.id} classes={wishClasses}>
              <span>{wish.has(product.id) ? text.wishAdded : text.wishAdd}</span>
            </WishButton>
            <div className="mt-4.5 grid gap-1 bg-bg px-3.5 py-3 text-12 text-mute">
              {text.shipping.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <div className="mt-6 border-t border-line">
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
        <Reviews product={product} />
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
      </main>
      <Footer />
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
        <main className={wrap}>
          <h1 className={title}>{text.notFound.text}</h1>
          <Link to={paths.list()}>{text.notFound.back}</Link>
        </main>
        <Footer />
      </>
    );
  }
  return <ItemView key={product.id} product={product} />;
}
