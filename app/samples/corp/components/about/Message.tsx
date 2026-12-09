import { aboutPage } from "../../content/about";
import { Img } from "../Img";
import { Reveal } from "../Reveal";

export function Message() {
  const text = aboutPage.message;
  return (
    <section aria-labelledby="message-title" className="bg-white px-gut py-sec">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="wipe-in aspect-4/5 overflow-hidden bg-steel">
            <Img
              image={text.image}
              alt={text.alt}
              className="grade zoom-settle size-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal className="grid content-center gap-8 lg:col-span-6 lg:col-start-7">
          <h2 id="message-title" className="text-13 tracking-8 text-mute">
            {text.title}
          </h2>
          <div className="grid gap-6 font-min text-18 leading-body tracking-4 rise-in">
            {text.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="text-14 tracking-8 rise-in delay-200">{text.name}</p>
        </Reveal>
      </div>
    </section>
  );
}
