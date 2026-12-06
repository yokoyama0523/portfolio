import { cva } from "class-variance-authority";

const veil = cva("absolute inset-x-0", {
  variants: {
    side: {
      top: "top-0 h-40 bg-linear-to-b from-veil-top to-veil-soft",
      bottom: "bottom-0 h-3/5 bg-linear-to-t from-veil to-veil-soft",
    },
  },
  defaultVariants: { side: "bottom" },
});

export function Veil({ side }: { side?: "top" | "bottom" }) {
  return <div className={veil({ side })} aria-hidden="true" />;
}
