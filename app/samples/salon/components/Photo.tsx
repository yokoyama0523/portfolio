import type { ImageAsset } from "../lib/images";
import { cn } from "../lib/utils";
import { Img } from "./Img";

const framing: Record<string, string> = {
  blade: "object-blade",
  crown: "object-crown",
  face: "object-face",
};

type Props = {
  image: ImageAsset;
  alt?: string;
  focus?: string;
  priority?: boolean;
  className?: string;
};

export function Photo({ image, alt, focus, priority, className }: Props) {
  return (
    <Img
      className={cn("size-full object-cover", focus && framing[focus], className)}
      image={image}
      alt={alt}
      priority={priority}
    />
  );
}
