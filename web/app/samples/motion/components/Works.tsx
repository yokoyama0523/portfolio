import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { Img } from "~/samples/shared/Img";
import { gsap } from "../animation";
import { studio } from "../content/studio";
import { jp } from "../ui";

const { works } = studio;

export function Works({ animate }: { animate: boolean }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!animate || !track.current) return;
      const element = track.current;
      const distance = () => element.scrollWidth - window.innerWidth;
      gsap.to(element, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: root, dependencies: [animate] },
  );

  return (
    <section
      ref={root}
      className="relative h-screen overflow-hidden motion-reduce:h-auto motion-reduce:overflow-auto"
      id={works.id}
    >
      <div className="absolute top-7 left-gut z-2 text-12 tracking-2">
        <b className="block text-works leading-none tracking-n3">{works.title}</b>
        <span className={jp}>{works.years}</span>
      </div>
      <div
        ref={track}
        className="flex h-full items-center gap-8 px-gut will-change-transform motion-reduce:overflow-x-auto motion-reduce:pt-25 motion-reduce:pb-10"
      >
        {works.items.map((item, i) => (
          <div
            key={item.name}
            className="group relative block w-card flex-none max-md:w-card-md"
            data-cur={works.cursor}
          >
            <span className="absolute -top-7.5 left-0 font-serif text-22 italic">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="aspect-16/10 overflow-hidden bg-card">
              <Img
                className="size-full scale-105 object-cover object-top transition-transform duration-1200 ease-soft group-hover:scale-none"
                image={item.image}
              />
            </div>
            <div className="mt-3.5 flex items-baseline justify-between text-13">
              <b className="text-22 tracking-n2">{item.name}</b>
              <span className="font-jp text-12 text-ink-2">{item.note}</span>
            </div>
          </div>
        ))}
        <div className="grid w-end flex-none place-items-center font-serif text-section italic">
          {works.end.before} <i>{works.end.italic}</i> {works.end.after}
        </div>
      </div>
    </section>
  );
}
