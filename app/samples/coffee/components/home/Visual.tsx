import { home, type Level, type Scene } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";

const fill: Record<Level, string> = {
  10: "h-1/10",
  18: "h-9/50",
  30: "h-3/10",
  48: "h-12/25",
  64: "h-16/25",
  82: "h-41/50",
  100: "h-full",
};

export function Visual({ scene }: { scene: Scene }) {
  return (
    <aside
      className="sticky top-0 h-screen overflow-hidden bg-night max-md:relative max-md:top-auto max-md:h-visual-md"
      aria-hidden="true"
    >
      {home.photos.map((photo, i) => (
        <div
          key={photo.key}
          className={cn(
            "absolute inset-0 transition-opacity duration-1200 motion-reduce:transition-none",
            photo.key === scene.photo ? "opacity-100" : "opacity-0",
          )}
        >
          <Img image={photo.image} priority={i === 0} className="size-full object-cover" />
        </div>
      ))}
      <div className="absolute bottom-9 left-gut z-2 flex items-end gap-4 text-white">
        <div className="relative h-gauge w-1.5 overflow-hidden bg-track">
          <i
            className={cn(
              "absolute inset-x-0 bottom-0 bg-roast transition-level duration-900",
              fill[scene.level],
            )}
          />
        </div>
        <div className="font-en text-11 leading-normal tracking-14">
          <b className="block text-26 font-bold tracking-n1">{scene.label}</b>
          {home.gaugeCaption}
        </div>
      </div>
    </aside>
  );
}
