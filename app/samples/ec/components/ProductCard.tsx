import { useState } from "react";
import { Link } from "react-router";
import { image } from "../assets";
import { type Product, swatchOf } from "../content/catalog";
import { paths } from "../content/paths";
import { shell } from "../content/shell";
import { cn } from "../lib/utils";
import { yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { productStock } from "../store/stock";
import { Img } from "./Img";
import { WishButton } from "./WishButton";

const text = shell.card;

const photo = "size-full object-cover motion-reduce:transition-none";

export function ProductCard({ product }: { product: Product }) {
  const { stockOverrides } = useShop();
  const variant = product.variants[0];
  const soldOut = productStock(stockOverrides, product) === 0;
  const [second, setSecond] = useState<"off" | "load" | "on">("off");
  const backImage = variant.images[1];
  const label = soldOut ? text.soldOut : product.isNew ? text.isNew : "";
  return (
    <article className="group relative">
      <Link
        className="relative block aspect-3/4 overflow-hidden bg-stone"
        to={paths.item(product.id)}
        onPointerEnter={() => setSecond((s) => (s === "off" ? "load" : s))}
      >
        <Img
          className={cn(photo, "transition-zoom duration-1600 ease-out-lux group-hover:scale-103")}
          image={image(variant.images[0])}
          alt={`${product.name} ${variant.color}`}
        />
        {backImage && second !== "off" && (
          <Img
            image={image(backImage)}
            className={cn(
              photo,
              "absolute inset-0 opacity-0 back-fade",
              second === "on" && "group-hover:opacity-100",
            )}
            onLoad={() => setSecond("on")}
          />
        )}
      </Link>
      <WishButton id={product.id} place="card" />
      <div className="mt-4 grid justify-items-center gap-1.5 px-2 text-center">
        <span className="h-3 font-en text-9.5 leading-none tracking-20 text-mute">{label}</span>
        <Link
          className="font-en text-11 leading-cozy tracking-12 uppercase"
          to={paths.item(product.id)}
        >
          {product.name}
        </Link>
        <span className="font-en text-11.5 tracking-4 text-body-soft">
          {yen(product.price)}
          <small className="ml-1 font-f text-10 text-mute">{text.taxIncluded}</small>
        </span>
        {product.variants.length > 1 && (
          <span className="mt-0.5 flex gap-1.5">
            {product.variants.map((item) => (
              <i
                key={item.color}
                className={cn(
                  "size-2 rounded-circle border border-swatch-edge",
                  swatchOf(item.color),
                )}
                title={item.color}
              />
            ))}
          </span>
        )}
      </div>
    </article>
  );
}
