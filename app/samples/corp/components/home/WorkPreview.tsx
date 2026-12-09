import { useRef } from "react";
import { usePointerFollow } from "../../hooks/usePointerFollow";
import type { ImageAsset } from "../../lib/images";
import { cn } from "../../lib/utils";
import { Img } from "../Img";

type Props = { images: readonly ImageAsset[]; active: number | null };

export function WorkPreview({ images, active }: Props) {
  const across = useRef<HTMLDivElement>(null);
  const down = useRef<HTMLDivElement>(null);
  usePointerFollow(across, down);
  return (
    <div
      ref={across}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 hidden pointer-fine:md:block"
    >
      <div ref={down}>
        <div
          className={cn(
            "relative aspect-4/5 w-preview -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-steel transition duration-700 ease-precise",
            active === null ? "scale-90 opacity-0" : "scale-100 opacity-100",
          )}
        >
          {images.map((image, i) => (
            <Img
              key={image.src}
              image={image}
              className={cn(
                "grade absolute inset-0 size-full object-cover transition-clip duration-700 ease-shutter",
                i === active ? "clip-open" : "clip-shut",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
