import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../../cart/CartContext";
import { home } from "../../content/home";
import { itemPage } from "../../content/item";
import { type ItemId, items } from "../../content/store";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

function StepButton({
  label,
  sign,
  onClick,
}: {
  label: string;
  sign: string;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      className="h-11 w-10 rounded-none px-1.5 text-13 font-light text-sumi hover:bg-transparent hover:text-sumi"
      aria-label={label}
      onClick={onClick}
    >
      {sign}
    </Button>
  );
}

export function Purchase({ id }: { id: ItemId }) {
  const item = items[id];
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const clamp = (value: number) => Math.min(Math.max(value, 1), item.stock);
  return (
    <div className="mt-2 mb-7 flex flex-wrap items-center gap-4">
      <div className="inline-flex items-center border border-sumi">
        <StepButton
          label={itemPage.decrease}
          sign="−"
          onClick={() => setQuantity(clamp(quantity - 1))}
        />
        <Input
          type="number"
          className="numeric h-11 w-12 rounded-none border-0 px-0.5 py-px text-center text-13 tracking-normal shadow-none spin:hidden md:text-13"
          aria-label={itemPage.quantityLabel}
          min={1}
          max={item.stock}
          value={quantity}
          onChange={(event) => setQuantity(clamp(Number(event.target.value) || 1))}
        />
        <StepButton
          label={itemPage.increase}
          sign="＋"
          onClick={() => setQuantity(clamp(quantity + 1))}
        />
      </div>
      <Button
        type="button"
        className="h-11 rounded-none bg-sumi px-8 text-11.5 font-light tracking-24 text-ash hover:bg-sumi"
        onClick={() => {
          add(id, quantity);
          toast(home.cart.added(item.name));
        }}
      >
        {itemPage.add}
      </Button>
    </div>
  );
}
