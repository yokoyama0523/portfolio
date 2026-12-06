import { Link } from "react-router";
import { inn } from "../content/inn";
import { reserve } from "../content/reserve";
import { jpDate } from "../lib/dates";
import { isoToDate } from "./availability";
import { ReserveButton } from "./ReserveButton";
import type { StayForm } from "./useStayForm";

const text = reserve.done;

export function DonePane({ form }: { form: StayForm }) {
  return (
    <section className="py-7.5 text-center">
      <h2 className="font-min text-24 font-normal tracking-24">{text.title}</h2>
      <div className="mt-4 mb-1 font-min text-32 tracking-10">
        <small className="block font-got text-10.5 tracking-30 text-fg-2">{text.number}</small>
        <span>{form.receipt}</span>
      </div>
      <p className="my-p text-fg-2">
        {text.summary(
          jpDate(isoToDate(form.date)),
          form.nights,
          form.room?.name ?? "",
          form.adults,
        )}
      </p>
      {text.boxes.map((box) => (
        <div
          key={box.title}
          className="mx-auto mt-7 max-w-form border border-line bg-white px-6 py-5 text-left text-12.5"
        >
          <b className="mb-1.5 block font-min text-15 font-normal tracking-20">{box.title}</b>
          {box.text}
        </div>
      ))}
      <p className="mt-7 mb-p">
        <ReserveButton asChild tone="ghost">
          <Link to={inn.paths.home}>{text.back}</Link>
        </ReserveButton>
      </p>
    </section>
  );
}
