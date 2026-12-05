import { Img } from "~/samples/shared/Img";
import { home } from "../../content/home";
import { Head } from "./Head";
import { cover, section, title } from "./ui";

const { think } = home;

export function Think() {
  return (
    <section className={section} id={think.id}>
      <Head title={think.title} />
      <div className="grid grid-cols-three gap-col max-md:grid-cols-one">
        {think.items.map((item) => (
          <div key={item.title}>
            <h3 className={`${title} mb-2`}>{item.title}</h3>
            <p className="text-mute">{item.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-pics grid grid-cols-three gap-3 max-md:grid-cols-one">
        {think.photos.map((photo) => (
          <figure key={photo.caption}>
            <div className="aspect-4/3 overflow-hidden">
              <Img className={cover} image={photo.image} />
            </div>
            <figcaption className="mt-2 text-11.5 text-mute">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
