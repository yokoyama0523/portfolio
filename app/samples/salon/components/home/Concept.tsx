import { home } from "../../content/home";
import { Photo } from "../Photo";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";
import { Split } from "./Split";

const { concept } = home;

export function Concept() {
  return (
    <Section id={concept.id}>
      <Split>
        <SectionTitle>{concept.title}</SectionTitle>
        <div className="max-w-text">
          {concept.paragraphs.map((text, i) => (
            <p key={text} className={i > 0 ? "mt-para" : undefined}>
              {text}
            </p>
          ))}
        </div>
      </Split>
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
            <Photo image={item.image} focus={item.focus} />
            <figcaption className="mt-1.5 text-10.5 tracking-8 text-mute">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
