import { useState } from "react";
import { useCart } from "../../cart/CartContext";
import { home } from "../../content/home";
import { itemPage } from "../../content/item";
import { type ItemId, items } from "../../content/store";
import { plainButton } from "../../ui";

const step = `${plainButton} h-11 w-10`;

export function Purchase({ id }: { id: ItemId }) {
  const item = items[id];
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const clamp = (value: number) => Math.min(Math.max(value, 1), item.stock);
  return (
    <div className="mt-2 mb-7 flex flex-wrap items-center gap-4">
      <div className="inline-flex items-center border border-sumi">
        <button
          type="button"
          className={step}
          aria-label={itemPage.decrease}
          onClick={() => setQuantity(clamp(quantity - 1))}
        >
          −
        </button>
        <input
          type="number"
          className="numeric h-11 w-12 px-0.5 py-px text-center tracking-normal spin:hidden"
          aria-label={itemPage.quantityLabel}
          min={1}
          max={item.stock}
          value={quantity}
          onChange={(event) => setQuantity(clamp(Number(event.target.value) || 1))}
        />
        <button
          type="button"
          className={step}
          aria-label={itemPage.increase}
          onClick={() => setQuantity(clamp(quantity + 1))}
        >
          ＋
        </button>
      </div>
      <button
        type="button"
        className="h-11 cursor-pointer bg-sumi px-8 text-11.5 tracking-24 text-ash"
        onClick={() => add(id, quantity, home.cart.added(item.name))}
      >
        {itemPage.add}
      </button>
    </div>
  );
}
