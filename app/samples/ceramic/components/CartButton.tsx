import { useCart } from "../cart/CartContext";
import { home } from "../content/home";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

export function CartButton({ className }: { className?: string }) {
  const { count, setOpen } = useCart();
  return (
    <Button
      type="button"
      variant="ghost"
      className={cn(
        "h-auto rounded-none px-1.5 pt-px pb-px text-11.5 font-light tracking-20 text-sumi hover:bg-transparent hover:text-sumi",
        className,
      )}
      onClick={() => setOpen(true)}
    >
      {home.cart.open(count)}
    </Button>
  );
}
