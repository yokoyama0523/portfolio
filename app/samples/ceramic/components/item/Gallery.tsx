import { useState } from "react";
import { cx } from "~/samples/shared/cx";
import { Img } from "~/samples/shared/Img";
import type { ImageAsset } from "~/samples/shared/images";
import { itemPage } from "../../content/item";
import { photo } from "../../ui";

export function Gallery({ images, alt }: { images: ImageAsset[]; alt: string }) {
  const [current, setCurrent] = useState(0);
  return (
    <div>
      <div className="aspect-square overflow-hidden bg-ash">
        <Img image={images[current]} alt={alt} priority className={photo} />
      </div>
      <div className="mt-3 flex gap-2.5">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            className={cx(
              "aspect-square w-18 cursor-pointer overflow-hidden border",
              i === current ? "border-sumi" : "border-transparent",
            )}
            aria-label={itemPage.thumbLabel(i + 1)}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            <Img image={image} className={photo} />
          </button>
        ))}
      </div>
    </div>
  );
}
