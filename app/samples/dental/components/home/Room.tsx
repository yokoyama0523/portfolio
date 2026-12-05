import { Img } from "~/samples/shared/Img";
import { Lines } from "~/samples/shared/Lines";
import { home } from "../../content/home";
import { Sentences } from "../Sentences";
import { prose, secHead, secTitle, section } from "../ui";

const text = home.room;
const crops = ["", "object-room-2", "object-room-3"];

export function Room() {
  return (
    <section className={section} id={text.id} aria-labelledby="room-title">
      <div className={secHead}>
        <h2 id="room-title" className={secTitle}>
          {text.title}
        </h2>
        <p className={prose}>
          <Lines lines={text.lead} />
        </p>
      </div>
      <ul className="grid grid-cols-3 gap-8 max-lg:gap-6 max-md:no-scrollbar max-md:-mr-gutter max-md:grid-flow-col max-md:auto-cols-room max-md:grid-cols-none max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:pr-gutter max-xs:gap-x-4 max-xs:gap-y-8">
        {text.photos.map((photo, i) => (
          <li key={photo.caption} className="max-md:snap-start">
            <figure>
              <Img
                className={`w-full rounded-box aspect-4/5 object-cover ${crops[i] ?? ""}`}
                image={photo.image}
                alt={photo.caption}
              />
              <figcaption className="mt-3.5 text-13 leading-note text-ink-2">
                <b className="mb-1 block font-min text-16 font-semibold leading-relaxed tracking-12 text-ink">
                  {photo.caption}
                </b>
                <Sentences text={photo.text} />
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
