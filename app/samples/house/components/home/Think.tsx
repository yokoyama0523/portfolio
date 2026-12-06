import { home } from "../../content/home";
import { Img } from "../Img";
import { Head } from "./Head";
import { Section } from "./Section";

const { think } = home;

export function Think() {
  return (
    <Section id={think.id}>
      <Head title={think.title} />
      <div className="grid grid-cols-three gap-col max-md:grid-cols-one">
        {think.items.map((item) => (
          <div key={item.title}>
            <h3 className="mb-2 font-min text-20 font-bold tracking-8">{item.title}</h3>
            <p className="text-mute">{item.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-pics grid grid-cols-three gap-3 max-md:grid-cols-one">
        {think.photos.map((photo) => (
          <figure key={photo.caption}>
            <div className="aspect-4/3 overflow-hidden">
              <Img className="size-full object-cover" image={photo.image} />
            </div>
            <figcaption className="mt-2 text-11.5 text-mute">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
