import { useState } from "react";
import { Link } from "react-router";
import { Img } from "~/samples/shared/Img";
import { image } from "../assets";
import { type Product, swatchOf } from "../content/catalog";
import { paths } from "../content/paths";
import { shell } from "../content/shell";
import { yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { productStock } from "../store/stock";
import { WishButton } from "./WishButton";

const text = shell.card;

const photo =
  "size-full object-cover mix-blend-multiply group-hover:scale-104 motion-reduce:transition-none";
const front = `${photo} transition-zoom duration-1200 ease-out-lux`;
const back = `${photo} absolute inset-0 opacity-0 back-fade`;
const backOn = `${back} group-hover:opacity-100`;
const tagBase = "absolute bg-tag-soft px-2 py-px tracking-8 not-italic";
const tagKind = {
  sale: "top-2.5 font-display text-12 text-asagi",
  new: "top-2.5 font-display text-12 text-ink",
  out: "top-2.5 font-f text-10.5 text-mute",
  few: "bottom-2.5 font-f text-10.5 text-ink",
};
const wish = {
  root: "absolute right-1.5 grid size-9 place-items-center text-ink",
  icon: "size-4.25 stroke-wish transition-fill duration-300",
  on: "fill-ink motion-safe:animate-wish",
};

export function ProductCard({ product, rank }: { product: Product; rank?: number }) {
  const { stockOverrides } = useShop();
  const variant = product.variants[0];
  const left = productStock(stockOverrides, product);
  const [second, setSecond] = useState<"off" | "load" | "on">("off");
  const tags = [
    product.sale ? { key: "sale", label: text.sale } : null,
    product.isNew ? { key: "new", label: text.isNew } : null,
    left === 0
      ? { key: "out", label: text.soldOut }
      : left <= text.fewAt
        ? { key: "few", label: text.few }
        : null,
  ].filter((tag) => tag !== null);
  const backImage = variant.images[1];
  return (
    <article className="group relative">
      {rank !== undefined && (
        <span className="mb-3.5 block text-center font-display text-22 leading-none">{rank}</span>
      )}
      <Link
        className="relative block aspect-3/4 overflow-hidden bg-stone"
        to={paths.item(product.id)}
        onPointerEnter={() => setSecond((s) => (s === "off" ? "load" : s))}
      >
        <Img
          className={front}
          image={image(variant.images[0])}
          alt={`${product.name} ${variant.color}`}
        />
        {backImage && second !== "off" && (
          <Img
            image={image(backImage)}
            className={second === "on" ? backOn : back}
            onLoad={() => setSecond("on")}
          />
        )}
        {tags.map((tag, i) => (
          <i
            key={tag.key}
            className={`${tagBase} ${i === 0 ? "left-2.5" : "left-16"} ${tagKind[tag.key as keyof typeof tagKind]} ${rank === undefined ? "" : "hidden"}`}
          >
            {tag.label}
          </i>
        ))}
      </Link>
      <WishButton
        id={product.id}
        classes={{ ...wish, root: `${wish.root} ${rank === undefined ? "top-1.5" : "top-10.5"}` }}
      />
      <div className="mt-3.5 mb-1.5 flex items-center justify-center gap-1.25">
        {product.variants.slice(0, text.swatchLimit).map((item) => (
          <i
            key={item.color}
            className="size-2 rounded-circle border border-swatch-edge"
            style={{ background: swatchOf(item.color) }}
            title={item.color}
          />
        ))}
        {product.variants.length > text.swatchLimit && (
          <small className="text-10 text-mute">+{product.variants.length - text.swatchLimit}</small>
        )}
      </div>
      <Link
        className="block text-center text-12.5 leading-cozy font-normal tracking-6"
        to={paths.item(product.id)}
      >
        {product.name}
      </Link>
      <div className="mt-1 text-center text-13 tracking-6">
        {product.sale ? (
          <>
            <s className="mr-2 text-mute">{yen(product.price)}</s>{" "}
            <b className="font-normal text-asagi">{yen(product.sale)}</b>
          </>
        ) : (
          <b className="font-normal">{yen(product.price)}</b>
        )}
        <small className="ml-1 font-f text-10 text-mute">{text.taxIncluded}</small>
      </div>
    </article>
  );
}
