import { Img } from "~/samples/shared/Img";
import { openhouse } from "../content/openhouse";

const { event } = openhouse;
const detail = "mt-1.5 text-12.5 text-mute";

export function EventCard() {
  return (
    <div className="mb-8.5 grid grid-cols-event items-center gap-5.5 border border-line bg-white p-4 max-sm:grid-cols-one">
      <div className="aspect-4/3 overflow-hidden">
        <Img className="size-full object-cover" image={event.image} priority />
      </div>
      <div>
        <h2 className="font-min text-22 font-normal tracking-6">{event.title}</h2>
        <p className={detail}>{event.when}</p>
        <p className={detail}>{event.text}</p>
      </div>
    </div>
  );
}
