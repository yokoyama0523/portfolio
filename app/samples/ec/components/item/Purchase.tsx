import { type Product, swatchOf } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { useShop } from "../../store/ShopContext";
import { btn } from "../../ui";

const label = "mt-6 mb-2.5 text-11.5 tracking-8 text-mute";
const picked = "ml-1.5 font-medium text-ink";
const swatch = "relative size-9.5 rounded-circle bg-clip-content p-0.75";
const sizeButton = "relative h-11 border text-12.5 tracking-4";
const sizeState = {
  on: "border-ink bg-ink text-w",
  out: "border-line text-size-out sold-out",
  free: "border-line bg-w",
};
const stockState = { alert: "text-sale", none: "text-mute" };

type Props = {
  product: Product;
  colorIndex: number;
  size: string | null;
  soldOutNotice: boolean;
  onColor: (index: number) => void;
  onSize: (size: string) => void;
  onSoldOut: () => void;
  onAdd: () => void;
  onGuide: () => void;
};

export function Purchase(props: Props) {
  const { product, colorIndex, size } = props;
  const { stock } = useShop();
  const color = product.variants[colorIndex].color;
  const left = size ? stock(product.id, color, size) : null;
  const status = props.soldOutNotice
    ? { tone: stockState.alert, text: text.soldOutSize }
    : left === null
      ? { tone: stockState.none, text: text.pickSize }
      : { tone: stockState.none, text: text.inStock };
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
            className={`${swatch} ${swatchOf(variant.color)} ${i === colorIndex ? "border-thick border-ink" : "border border-swatch-edge"}`}
            title={variant.color}
            onClick={() => props.onColor(i)}
          />
        ))}
      </fieldset>
      {product.sizes.length > 1 && (
        <>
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
                </button>
              );
            })}
          </fieldset>
          <button
            type="button"
            className="mt-3 inline-block border-b border-current pb-0.5 text-11.5 tracking-4"
            onClick={props.onGuide}
          >
            {text.sizeGuide}
          </button>
        </>
      )}
      <div className={`mt-4 min-h-stk text-11.5 ${status.tone}`}>{status.text}</div>
      <button
        type="button"
        className={`${btn()} mt-3 w-full`}
        disabled={!(size && left)}
        onClick={props.onAdd}
      >
        {size && left === 0 ? text.soldOut : text.add}
      </button>
    </>
  );
}
