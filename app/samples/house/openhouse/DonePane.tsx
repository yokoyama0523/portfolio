import { Link } from "react-router";
import { builder } from "../content/builder";
import { openhouse } from "../content/openhouse";
import { OpenhouseButton } from "./OpenhouseButton";
import type { OpenhouseForm } from "./useOpenhouseForm";

const text = openhouse.done;

export function DonePane({ form }: { form: OpenhouseForm }) {
  const { confirm } = openhouse;
  return (
    <section className="py-7.5 text-center">
      <h2 className="font-min text-30 font-normal tracking-8">{text.title}</h2>
      <div className="mt-4 mb-1 font-min text-30">
        <small className="block font-got text-10.5 tracking-24 text-mute">{text.number}</small>
        <span>{form.receipt}</span>
      </div>
      <p className="my-p text-mute">
        {form.slot}　／　{confirm.adults} {form.adults}　{confirm.kids} {form.kids}
      </p>
      {text.boxes.map((box) => (
        <div
          key={box.title}
          className="mx-auto mt-6.5 max-w-box border border-line bg-white px-5.5 py-4.5 text-left text-12.5"
        >
          <b className="mb-1.5 block text-14 font-normal tracking-12">{box.title}</b>
          {box.text}
        </div>
      ))}
      <p className="mt-7 mb-p">
        <OpenhouseButton asChild tone="ghost">
          <Link to={builder.paths.home}>{text.back}</Link>
        </OpenhouseButton>
      </p>
    </section>
  );
}
