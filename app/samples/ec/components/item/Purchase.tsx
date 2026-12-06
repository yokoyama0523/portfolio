import { type Product, swatchOf } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { cn } from "../../lib/utils";
import { useShop } from "../../store/ShopContext";
import { PlainButton } from "../PlainButton";
import { ShopButton } from "../ShopButton";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";

const label = "mt-6 mb-2.5 text-11.5 tracking-8 text-mute";
const picked = "ml-1.5 font-medium text-ink";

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
    ? { tone: "text-sale", text: text.soldOutSize }
    : { tone: "text-mute", text: left === null ? text.pickSize : text.inStock };
  return (
    <>
      <div className={label}>
        {text.colorLabel}
        <b className={picked}>{color}</b>
      </div>
      <ToggleGroup
        type="single"
        value={String(colorIndex)}
        onValueChange={(value) => value && props.onColor(Number(value))}
        className="flex flex-wrap justify-start gap-2"
        aria-label={text.colorLabel}
      >
        {product.variants.map((variant, i) => (
          <ToggleGroupItem
            key={variant.color}
            value={String(i)}
            aria-label={variant.color}
            title={variant.color}
            className={cn(
              "relative size-9.5 min-w-0 flex-none rounded-circle bg-clip-content p-0.75 shadow-none first:rounded-circle last:rounded-circle hover:bg-clip-content",
              swatchOf(variant.color),
              i === colorIndex ? "border-thick border-ink" : "border border-swatch-edge",
            )}
          />
        ))}
      </ToggleGroup>
      {product.sizes.length > 1 && (
        <>
          <div className={label}>
            {text.sizeLabel}
            <b className={picked}>{size ?? ""}</b>
          </div>
          <ToggleGroup
            type="single"
            value={size ?? ""}
            onValueChange={(option) => {
              if (!option) return;
              if (stock(product.id, color, option) === 0) props.onSoldOut();
              else props.onSize(option);
            }}
            className="grid grid-cols-sizes gap-1.5"
            aria-label={text.sizeLabel}
          >
            {product.sizes.map((option) => {
              const out = stock(product.id, color, option) === 0;
              return (
                <ToggleGroupItem
                  key={option}
                  value={option}
                  aria-disabled={out || undefined}
                  className={cn(
                    "relative h-11 min-w-0 rounded-none border text-12.5 font-normal tracking-4 shadow-none first:rounded-none last:rounded-none hover:bg-transparent hover:text-current",
                    option === size
                      ? "border-ink bg-ink text-w hover:bg-ink hover:text-w"
                      : out
                        ? "border-line text-size-out sold-out"
                        : "border-line bg-w",
                  )}
                >
                  {option}
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>
          <PlainButton
            type="button"
            className="mt-3 border-b border-current pb-0.5 text-11.5 tracking-4"
            onClick={props.onGuide}
          >
            {text.sizeGuide}
          </PlainButton>
        </>
      )}
      <div className={`mt-4 min-h-stk text-11.5 ${status.tone}`} role="status">
        {status.text}
      </div>
      <ShopButton
        type="button"
        block
        className="mt-3"
        disabled={!(size && left)}
        onClick={props.onAdd}
      >
        {size && left === 0 ? text.soldOut : text.add}
      </ShopButton>
    </>
  );
}
