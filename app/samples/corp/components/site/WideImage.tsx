import type { ImageAsset } from "../../lib/images";
import { Img } from "../Img";
import { Reveal } from "../Reveal";

type Props = { image: ImageAsset; alt: string; priority?: boolean };

export function WideImage({ image, alt, priority }: Props) {
  return (
    <Reveal className="px-gut">
      <div className="wipe-in aspect-wide overflow-hidden bg-steel max-md:aspect-4/3">
        <Img
          image={image}
          alt={alt}
          priority={priority}
          className="grade zoom-settle size-full object-cover"
        />
      </div>
    </Reveal>
  );
}
