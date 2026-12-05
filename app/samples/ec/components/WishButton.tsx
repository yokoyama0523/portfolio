import type { ReactNode } from "react";
import { shell } from "../content/shell";
import { useShop } from "../store/ShopContext";
import { HeartIcon } from "../ui/Icons";
import { useToast } from "../ui/ToastContext";

type Classes = { root: string; icon: string; on: string };
type Props = { id: string; classes: Classes; label?: string; children?: ReactNode };

export function WishButton({ id, classes, label = shell.card.wish, children }: Props) {
  const { wish } = useShop();
  const toast = useToast();
  const on = wish.has(id);
  return (
    <button
      type="button"
      className={classes.root}
      aria-label={children ? undefined : label}
      aria-pressed={on}
      onClick={(event) => {
        event.preventDefault();
        const added = wish.toggle(id);
        toast(added ? shell.toast.wishOn : shell.toast.wishOff);
      }}
    >
      <HeartIcon className={on ? `${classes.icon} ${classes.on}` : classes.icon} />
      {children}
    </button>
  );
}
