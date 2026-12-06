import { type PointerEvent, useRef } from "react";
import { gsap } from "../animation";
import { studio } from "../content/studio";

const { contact } = studio;
const PULL = 0.35;

export function Contact({ magnetic }: { magnetic: boolean }) {
  const button = useRef<HTMLAnchorElement>(null);

  const pull = (event: PointerEvent<HTMLAnchorElement>) => {
    if (!magnetic || !button.current) return;
    const box = button.current.getBoundingClientRect();
    gsap.to(button.current, {
      x: (event.clientX - box.left - box.width / 2) * PULL,
      y: (event.clientY - box.top - box.height / 2) * PULL,
      duration: 0.4,
    });
  };
  const release = () => {
    if (magnetic) gsap.to(button.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.4)" });
  };

  return (
    <section
      className="flex min-h-screen flex-col justify-center gap-10 px-gut pt-section pb-tail"
      id={contact.id}
    >
      <div className="text-big leading-display font-black tracking-n5">
        {contact.big.before}{" "}
        <i className={`font-serif font-normal italic tracking-n2`}>{contact.big.italic}</i>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="font-jp text-13 leading-loose text-ink-2">
          <b className="block font-grot text-20 tracking-n2 text-ink">{contact.email}</b>
          {contact.address}
          <br />
          {contact.note}
        </div>
        <a
          ref={button}
          className="inline-flex size-45 items-center justify-center rounded-circle bg-blue text-15 font-bold tracking-n1 text-white will-change-transform"
          href={`mailto:${contact.email}`}
          data-cur=""
          onPointerMove={pull}
          onPointerLeave={release}
        >
          {contact.button}
        </a>
      </div>
    </section>
  );
}
