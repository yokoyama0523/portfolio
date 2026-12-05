import { cx } from "~/samples/shared/cx";
import { useCart } from "../cart/CartContext";
import { home } from "../content/home";

export function CartButton({ className }: { className?: string }) {
  const { count, setOpen } = useCart();
  return (
    <button
      type="button"
      className={cx("cursor-pointer px-1.5 pb-px", className ?? "pt-px")}
      onClick={() => setOpen(true)}
    >
      {home.cart.open(count)}
    </button>
  );
}
