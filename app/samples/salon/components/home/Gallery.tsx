import { Img } from "~/samples/shared/Img";
import { home } from "../../content/home";
import { cover } from "../../ui";
import { section } from "./ui";

const { gallery } = home;

const areas: Record<string, string> = {
  g1: "col-start-1 col-end-4 row-start-1 row-end-3 max-md:col-end-3 max-md:row-auto",
  g2: "col-start-4 col-end-6 row-start-1 row-end-2 max-md:col-auto max-md:row-auto",
  g3: "col-start-6 col-end-7 row-start-1 row-end-2 max-md:col-auto max-md:row-auto",
  g4: "col-start-4 col-end-7 row-start-2 row-end-3 max-md:col-start-1 max-md:col-end-3 max-md:row-auto",
  g5: "col-start-1 col-end-3 row-start-3 row-end-4 max-md:col-auto max-md:row-auto",
  g6: "col-start-3 col-end-7 row-start-3 row-end-4 max-md:col-auto max-md:row-auto",
};

export function Gallery() {
  return (
    <section className={section} id={gallery.id} aria-label={gallery.label}>
      <div className="grid auto-rows-gallery grid-cols-six gap-2 max-md:auto-rows-gallery-md max-md:grid-cols-two">
        {gallery.items.map((item) => (
          <figure key={item.area} className={`overflow-hidden ${areas[item.area]}`}>
            <Img
              className={cover}
              image={item.image}
              style={item.focus ? { objectPosition: item.focus } : undefined}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
