import { useState } from "react";
import { itemPage } from "../../content/item";
import type { ImageAsset } from "../../lib/images";
import { Img } from "../Img";
import { Button } from "../ui/button";

export function Gallery({ images, alt }: { images: ImageAsset[]; alt: string }) {
  const [current, setCurrent] = useState(0);
  return (
    <div>
      <div className="aspect-square overflow-hidden bg-ash">
        <Img image={images[current]} alt={alt} priority className="size-full object-cover" />
      </div>
      <div className="mt-3 flex gap-2.5">
        {images.map((image, i) => (
          <Button
            key={image.src}
            type="button"
            variant="ghost"
            className="aspect-square h-auto w-18 overflow-hidden rounded-none border border-transparent p-0 hover:bg-transparent aria-pressed:border-sumi"
            aria-label={itemPage.thumbLabel(i + 1)}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            <Img image={image} className="size-full object-cover" />
          </Button>
        ))}
      </div>
    </div>
  );
}
