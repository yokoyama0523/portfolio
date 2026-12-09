import { type RefObject, useRef } from "react";
import { useScrub } from "../../hooks/useScrub";
import type { ImageAsset } from "../../lib/images";
import { cn } from "../../lib/utils";
import { Img } from "../Img";

type Item = { image: ImageAsset; alt: string };

const places = [
  "md:top-0 md:left-0 md:w-5/12 aspect-3/4",
  "md:top-1/6 md:left-7/12 md:w-4/12 aspect-4/5",
  "md:top-1/2 md:left-1/12 md:w-6/12 aspect-4/3",
  "md:top-7/12 md:left-8/12 md:w-3/12 aspect-square",
];

const drifts: Keyframe[][] = [
  [{ translate: "0 4%" }, { translate: "0 -4%" }],
  [{ translate: "0 18%" }, { translate: "0 -18%" }],
  [{ translate: "0 8%" }, { translate: "0 -8%" }],
  [{ translate: "0 30%" }, { translate: "0 -30%" }],
];

type PieceProps = { item: Item; index: number; track: RefObject<HTMLDivElement | null> };

function Piece({ item, index, track }: PieceProps) {
  const ref = useRef<HTMLDivElement>(null);
  useScrub(ref, drifts[index % drifts.length], { track, start: "enter" });
  return (
    <div ref={ref} className={cn("overflow-hidden md:absolute", places[index % places.length])}>
      <Img image={item.image} alt={item.alt} className="grade size-full object-cover" />
    </div>
  );
}

export function Collage({ items }: { items: readonly Item[] }) {
  const track = useRef<HTMLDivElement>(null);
  return (
    <div ref={track} className="grid grid-cols-2 gap-3 md:relative md:block md:aspect-collage">
      {items.map((item, i) => (
        <Piece key={item.image.src} item={item} index={i} track={track} />
      ))}
    </div>
  );
}
