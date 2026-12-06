import type { Ref } from "react";
import { home } from "../../content/home";
import { rooms, yen } from "../../content/rooms";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { SectionTitle } from "./SectionTitle";

const text = home.rooms;

export function Rooms({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  return (
    <section ref={sectionRef} className="py-sec pr-gut pl-indent max-lg:pl-gut" id={text.id}>
      <Reveal className="mb-12 flex items-end gap-10">
        <SectionTitle>{text.title}</SectionTitle>
        <p className="m-0 max-w-text text-12.5 text-fg-2">{text.text}</p>
      </Reveal>
      <div className="grid grid-cols-three gap-cards max-lg:grid-cols-one">
        {rooms.map((room) => (
          <Reveal key={room.id} as="article">
            <div className="aspect-4/3 overflow-hidden">
              <Img className="size-full object-cover" image={room.image} />
            </div>
            <h3 className="mt-4.5 mb-1.5 font-min text-20 font-normal tracking-16">
              {room.name}
              <small className="ml-2.5 font-got text-11 tracking-20 text-fg-2">{room.count}</small>
            </h3>
            <p className="mb-2 text-12.5">{room.text}</p>
            <div className="font-min text-16 tracking-6">
              {text.pricePrefix} {yen(room.price)}
              <small className="ml-1.5 font-got text-10.5 text-fg-2">{text.notes[room.id]}</small>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
