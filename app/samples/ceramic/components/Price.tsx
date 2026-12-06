import { cn } from "../lib/utils";

const size = {
  list: { price: "text-22", note: "text-10.5" },
  detail: { price: "text-28", note: "text-11" },
};

type Props = { price: number; note: string; scale: keyof typeof size; className?: string };

export function Price({ price, note, scale, className }: Props) {
  return (
    <div className={cn("font-min tracking-6", size[scale].price, className)}>
      {price.toLocaleString("ja-JP")}
      <small className={cn("ml-1.5 font-got tracking-12 text-sumi-2", size[scale].note)}>
        {note}
      </small>
    </div>
  );
}
