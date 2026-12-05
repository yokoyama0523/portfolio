import { type Product, swatchOf } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { useShop } from "../../store/ShopContext";
import { btn } from "../../ui";

const label = "mt-4 mb-2 text-12 text-mute";
const step = "h-full w-10 text-18";
const picked = "ml-1.5 font-medium text-ink";
const swatch = "relative size-9.5 rounded-circle bg-clip-content p-0.75";
const sizeButton = "relative h-10.5 border text-13";
const sizeState = {
  on: "border-ink bg-ink text-w",
  out: "border-line text-size-out sold-out",
  free: "border-line bg-w",
};
const stockState = { few: "text-sale", ok: "text-ok", none: "" };

type Props = {
  product: Product;
  colorIndex: number;
  size: string | null;
  quantity: number;
  soldOutNotice: boolean;
  onColor: (index: number) => void;
  onSize: (size: string) => void;
  onQuantity: (quantity: number) => void;
  onSoldOut: () => void;
  onAdd: () => void;
  onGuide: () => void;
};

export function Purchase(props: Props) {
  const { product, colorIndex, size, quantity } = props;
  const { stock } = useShop();
  const color = product.variants[colorIndex].color;
  const left = size ? stock(product.id, color, size) : null;
  const status = props.soldOutNotice
    ? { tone: stockState.few, text: text.soldOutSize }
    : left === null
      ? { tone: stockState.none, text: text.pickSize }
      : left <= text.fewAt
        ? { tone: stockState.few, text: text.few(left) }
        : { tone: stockState.ok, text: text.inStock };
  const clamp = (value: number) => Math.min(text.maxQuantity, Math.max(1, value));
  return (
    <>
      <div className={label}>
        {text.colorLabel}
        <b className={picked}>{color}</b>
      </div>
      <fieldset className="flex flex-wrap gap-2" aria-label={text.colorLabel}>
        {product.variants.map((variant, i) => (
          <button
            key={variant.color}
            type="button"
            aria-pressed={i === colorIndex}
            aria-label={variant.color}
            className={`${swatch} ${i === colorIndex ? "border-thick border-ink" : "border border-swatch-edge"}`}
            style={{ background: swatchOf(variant.color), backgroundClip: "content-box" }}
            title={variant.color}
            onClick={() => props.onColor(i)}
          />
        ))}
      </fieldset>
      <div className={label}>
        {text.sizeLabel}
        <b className={picked}>{size ?? ""}</b>
      </div>
      <fieldset className="grid grid-cols-sizes gap-1.5" aria-label={text.sizeLabel}>
        {product.sizes.map((option) => {
          const n = stock(product.id, color, option);
          const on = option === size;
          const state = on ? sizeState.on : n === 0 ? sizeState.out : sizeState.free;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={option === size}
              aria-disabled={n === 0 || undefined}
              className={`${sizeButton} ${state}`}
              onClick={() => (n === 0 ? props.onSoldOut() : props.onSize(option))}
            >
              {option}
              {n > 0 && n <= text.fewAt && (
                <small
                  className={`absolute top-0.5 right-1 text-9 ${on ? "text-sale-soft" : "text-sale"}`}
                >
                  {text.fewBadge(n)}
                </small>
              )}
            </button>
          );
        })}
      </fieldset>
      <button
        type="button"
        className="mt-2.5 inline-block border-b border-ink text-11.5"
        onClick={props.onGuide}
      >
        {text.sizeGuide}
      </button>
      <div className={`mt-2.5 min-h-stk text-12 ${status.tone}`}>{status.text}</div>
      <div className="mt-4.5 grid grid-cols-act gap-2.5">
        <div className="inline-flex h-12 items-center border border-line">
          <button
            className={step}
            type="button"
            aria-label={text.decrease}
            onClick={() => props.onQuantity(clamp(quantity - 1))}
          >
            −
          </button>
          <input
            className="m-0 w-11 border-0 bg-w p-0 text-center text-14"
            type="text"
            inputMode="numeric"
            aria-label={text.quantity}
            value={quantity}
            onChange={(event) => props.onQuantity(clamp(Number(event.target.value) || 1))}
          />
          <button
            className={step}
            type="button"
            aria-label={text.increase}
            onClick={() => props.onQuantity(clamp(quantity + 1))}
          >
            ＋
          </button>
        </div>
        <button type="button" className={btn()} disabled={!(size && left)} onClick={props.onAdd}>
          {size && left === 0 ? text.soldOut : text.add}
        </button>
      </div>
    </>
  );
}
