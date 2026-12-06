import { Link } from "react-router";
import { image } from "../../assets";
import type { Product } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { paths } from "../../content/paths";
import { priceOf, yen } from "../../store/pricing";
import { btn } from "../../ui";
import { Img } from "../Img";

export type Added = { colorIndex: number; size: string; quantity: number };

type Props = { product: Product; added: Added | null; open: boolean; onClose: () => void };

export function MiniCart({ product, added, open, onClose }: Props) {
  const variant = product.variants[added?.colorIndex ?? 0];
  return (
    <aside
      className="fixed inset-y-0 right-0 z-60 w-mini translate-x-full bg-w p-6 transition-transform duration-400 ease-panel data-on:translate-none data-on:shadow-panel motion-reduce:transition-none"
      data-on={open || undefined}
      aria-label={text.mini.label}
      inert={!open}
    >
      <button type="button" className="absolute top-5.5 right-5 text-12.5" onClick={onClose}>
        {text.mini.close}
      </button>
      <h2 className="mb-4 text-15 font-medium">{text.mini.title}</h2>
      {added && (
        <div className="grid grid-cols-mini gap-3 text-12.5">
          <Img className="aspect-3/4 bg-bg object-cover" image={image(variant.images[0])} />
          <div>
            <b className="font-en text-11.5 font-normal tracking-12 uppercase">{product.name}</b>
            <br />
            {variant.color} / {added.size}
            <br />
            {yen(priceOf(product) * added.quantity)}
          </div>
        </div>
      )}
      <div className="mt-5 grid gap-2">
        <Link className={btn()} to={paths.cart}>
          {text.mini.cart}
        </Link>
        <button type="button" className={btn("w")} onClick={onClose}>
          {text.mini.keep}
        </button>
      </div>
    </aside>
  );
}
