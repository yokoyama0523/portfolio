import { Link } from "react-router";
import { image } from "../../assets";
import type { Product } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { paths } from "../../content/paths";
import { priceOf, yen } from "../../store/pricing";
import { Img } from "../Img";
import { ShopButton } from "../ShopButton";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "../ui/sheet";

export type Added = { colorIndex: number; size: string; quantity: number };

type Props = {
  product: Product;
  added: Added | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function MiniCart({ product, added, open, onOpenChange }: Props) {
  const variant = product.variants[added?.colorIndex ?? 0];
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-mini gap-0 border-0 bg-w p-6 font-f text-ink shadow-panel sm:max-w-none">
        <SheetTitle className="mb-4 text-15 font-medium">{text.mini.title}</SheetTitle>
        <SheetDescription className="sr-only">{text.mini.label}</SheetDescription>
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
          <ShopButton asChild>
            <Link to={paths.cart}>{text.mini.cart}</Link>
          </ShopButton>
          <SheetClose asChild>
            <ShopButton tone="w" type="button">
              {text.mini.keep}
            </ShopButton>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
