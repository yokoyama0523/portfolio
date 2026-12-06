import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { ScrollTrigger } from "../animation";
import { studio } from "../content/studio";
import { cx } from "../lib/cx";

const words = studio.manifesto;
const LEAD = 1.15;

export function Manifesto({ animate }: { animate: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(animate ? 0 : words.length);

  useGSAP(
    () => {
      if (!animate) {
        setLit(words.length);
        return;
      }
      setLit(0);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => setLit(Math.floor(self.progress * words.length * LEAD)),
      });
    },
    { scope: root, dependencies: [animate] },
  );

  return (
    <section ref={root} className="relative h-runway motion-reduce:h-auto">
      <div className="sticky top-0 grid h-screen place-items-center px-gut motion-reduce:static motion-reduce:h-auto motion-reduce:py-band">
        <p className="max-w-mani text-center text-mani leading-mani font-bold tracking-n3">
          {words.map((word, i) => (
            <span key={word.text}>
              {i > 0 && " "}
              <span
                className={cx(
                  "transition-opacity duration-200 motion-reduce:opacity-100",
                  i < lit ? "opacity-100" : "opacity-12",
                )}
              >
                {word.italic ? (
                  <i className="font-serif font-normal italic">{word.text}</i>
                ) : (
                  word.text
                )}
              </span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
