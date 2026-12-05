import { cx } from "~/samples/shared/cx";
import { Img } from "~/samples/shared/Img";
import { home, type Scene } from "../../content/home";

const photoBase = "absolute inset-0 transition-opacity duration-1200 motion-reduce:transition-none";

export function Visual({ scene }: { scene: Scene }) {
  return (
    <aside
      className="sticky top-0 h-screen overflow-hidden bg-night max-md:relative max-md:top-auto max-md:h-visual-md"
      aria-hidden="true"
    >
      {home.photos.map((photo, i) => (
        <div
          key={photo.key}
          className={cx(photoBase, photo.key === scene.photo ? "opacity-100" : "opacity-0")}
        >
          <Img image={photo.image} priority={i === 0} className="size-full object-cover" />
        </div>
      ))}
      <div className="absolute bottom-9 left-gut z-2 flex items-end gap-4 text-white">
        <div className="relative h-gauge w-1.5 overflow-hidden bg-track">
          <i
            className="absolute inset-x-0 bottom-0 bg-roast transition-level duration-900"
            style={{ height: `${scene.level}%` }}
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
