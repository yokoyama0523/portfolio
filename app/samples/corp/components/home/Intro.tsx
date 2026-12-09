import { home } from "../../content/home";
import { Reveal } from "../Reveal";
import { Phrases } from "../site/Phrases";
import { TextLink } from "../site/TextLink";
import { Collage } from "./Collage";

export function Intro() {
  const intro = home.intro;
  return (
    <section aria-labelledby="intro-title" className="px-gut py-sec">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Collage items={intro.images} />
        </div>
        <Reveal className="lg:sticky lg:top-sticky lg:col-span-4 lg:col-start-9 lg:self-start">
          <h2 id="intro-title" className="font-min text-head leading-head font-medium tracking-2">
            <Phrases lines={intro.title} />
          </h2>
          <div className="mt-10 grid gap-5 text-15 leading-body tracking-4 text-ink-2 rise-in delay-300">
            {intro.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <TextLink to={intro.link.to} className="mt-10">
            {intro.link.label}
          </TextLink>
        </Reveal>
      </div>
    </section>
  );
}
