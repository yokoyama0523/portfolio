import { aboutPage } from "../../content/about";
import { Reveal } from "../Reveal";
import { Phrases } from "../site/Phrases";

export function Philosophy() {
  const text = aboutPage.philosophy;
  return (
    <section aria-labelledby="philosophy-title" className="px-gut py-sec">
      <Reveal className="grid gap-12 lg:grid-cols-12">
        <h2
          id="philosophy-title"
          className="font-min text-head leading-head font-medium tracking-2 lg:col-span-6"
        >
          <Phrases lines={text.title} />
        </h2>
        <div className="grid gap-6 text-16 leading-body tracking-4 text-ink-2 rise-in delay-300 lg:col-span-5 lg:col-start-8">
          {text.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
