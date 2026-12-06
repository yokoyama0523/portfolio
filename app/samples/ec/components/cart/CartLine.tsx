import { Link } from "react-router";
import { image } from "../../assets";
import { cartPage as text } from "../../content/cart";
import { paths } from "../../content/paths";
import { priceOf, productById, yen } from "../../store/pricing";
import type { CartLine as Line } from "../../store/types";
import { Img } from "../Img";
import { Note } from "../Note";
import { PlainButton } from "../PlainButton";
import { QuantityStepper } from "./QuantityStepper";

type Props = {
  line: Line;
  left: number;
  onQuantity: (quantity: number) => void;
  onRemove: () => void;
};

export function CartLine({ line, left, onQuantity, onRemove }: Props) {
  const product = productById[line.id];
  const variant = product.variants.find((v) => v.color === line.color) ?? product.variants[0];
  return (
    <div className="grid grid-cols-cart-line items-start gap-4 border-t border-line py-4.5 last-of-type:border-b max-md:grid-cols-cart-line-md">
      <Link to={paths.item(product.id, line.color)}>
        <Img className="aspect-3/4 bg-bg object-cover" image={image(variant.images[0])} />
      </Link>
      <div>
        <Link className="font-en text-12 tracking-12 uppercase" to={paths.item(product.id)}>
          {product.name}
        </Link>
        <div className="mt-0.5 mb-2.5 text-12 text-mute">
          {text.variant(line.color, line.size, yen(priceOf(product)))}
        </div>
        <QuantityStepper
          value={line.qty}
          decreaseLabel={text.decrease}
          increaseLabel={text.increase}
          onDecrease={() => (line.qty <= 1 ? onRemove() : onQuantity(line.qty - 1))}
          onIncrease={() => onQuantity(line.qty + 1)}
        />
        <PlainButton
          type="button"
          className="ml-3.5 border-b border-line text-11.5 text-mute"
          onClick={onRemove}
        >
          {text.remove}
        </PlainButton>
        {left < line.qty ? (
          <Note tone="alert" className="mt-1.5 text-11.5">
            {text.fixed(left)}
          </Note>
        ) : left <= text.fewAt ? (
          <Note tone="alert" className="mt-1.5 text-11.5">
            {text.few(left)}
          </Note>
        ) : null}
      </div>
      <div className="text-right text-14 font-medium whitespace-nowrap max-md:col-start-2 max-md:text-left">
        {yen(priceOf(product) * line.qty)}
        <small className="block text-11 font-normal text-mute">{text.taxIncluded}</small>
      </div>
    </div>
  );
}
