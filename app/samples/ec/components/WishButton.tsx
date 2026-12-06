import { cva } from "class-variance-authority";
import { HeartIcon } from "lucide-react";
import type { ReactNode } from "react";
import { shell } from "../content/shell";
import { useToast } from "../hooks/useToast";
import { cn } from "../lib/utils";
import { useShop } from "../store/ShopContext";
import { PlainButton } from "./PlainButton";

const root = cva("", {
  variants: {
    place: {
      card: "absolute top-1.5 right-1.5 grid size-9 place-items-center text-ink",
      item: "mt-2 flex h-12 w-full items-center justify-center gap-2 border border-line text-12 tracking-8 transition-line duration-300 hover:border-ink",
    },
  },
});

const icon = cva("", {
  variants: {
    place: {
      card: "size-4.25 stroke-wish transition-fill duration-300",
      item: "size-4.5",
    },
    on: { true: "", false: "" },
  },
  compoundVariants: [
    { place: "card", on: true, className: "fill-ink motion-safe:animate-wish" },
    { place: "item", on: true, className: "fill-ink" },
  ],
});

type Props = { id: string; place: "card" | "item"; children?: ReactNode };

export function WishButton({ id, place, children }: Props) {
  const { wish } = useShop();
  const toast = useToast();
  const on = wish.has(id);
  return (
    <PlainButton
      type="button"
      className={cn(root({ place }))}
      aria-label={children ? undefined : shell.card.wish}
      aria-pressed={on}
      onClick={(event) => {
        event.preventDefault();
        const added = wish.toggle(id);
        toast(added ? shell.toast.wishOn : shell.toast.wishOff);
      }}
    >
      <HeartIcon className={icon({ place, on })} strokeWidth={1.5} />
      {children}
    </PlainButton>
  );
}
