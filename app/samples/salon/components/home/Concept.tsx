import { home } from "../../content/home";
import { cover, framing } from "../../ui";
import { Img } from "../Img";
import { h2, section, split } from "./ui";

const { concept } = home;

export function Concept() {
  return (
    <section className={section} id={concept.id}>
      <div className={split}>
        <h2 className={h2}>{concept.title}</h2>
        <div className="max-w-text">
          {concept.paragraphs.map((text, i) => (
            <p key={text} className={i > 0 ? "mt-para" : undefined}>
              {text}
            </p>
          ))}
        </div>
      </div>
      <div className="mt-strip grid grid-cols-strip gap-2 max-md:grid-cols-two">
        {concept.strip.map((item, i) => (
          <figure
            key={item.caption}
            className={
              i === 0
                ? "h-strip-h overflow-hidden max-md:col-start-1 max-md:col-end-3 max-md:aspect-4/3 max-md:h-auto"
                : "h-strip-h overflow-hidden max-md:aspect-4/5 max-md:h-auto"
            }
          >
            <Img
              className={item.focus ? `${cover} ${framing[item.focus]}` : cover}
              image={item.image}
            />
            <figcaption className="mt-1.5 text-10.5 tracking-8 text-mute">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
