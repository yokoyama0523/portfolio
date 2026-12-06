import { image } from "../../assets";
import { Img } from "../../components/Img";
import { cn } from "../../lib/utils";
import { productById } from "../../store/pricing";

type Props = { id: string; color?: string; className?: string };

export function Thumb({ id, color, className }: Props) {
  const product = productById[id];
  const variant = product?.variants.find((item) => item.color === color) ?? product?.variants[0];
  if (!variant) return null;
  return (
    <Img
      className={cn("aspect-3/4 w-8 shrink-0 rounded-sm bg-muted object-cover", className)}
      image={image(variant.images[0])}
    />
  );
}
