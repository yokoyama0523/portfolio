import { Link } from "react-router";
import { reserve } from "../content/reserve";
import { salon } from "../content/salon";
import { jpDate } from "../lib/dates";
import { ReserveButton } from "./ReserveButton";
import type { ReserveForm } from "./useReserveForm";

const text = reserve.done;

export function DonePane({ form }: { form: ReserveForm }) {
  const { date, time } = form;
  const menus = form.chosen.map((item) => item.name).join(text.menuSeparator);
  const summary = date
    ? `${jpDate(date)}　${time}${reserve.date.from}　／　${menus}　／　${form.stylist}`
    : "";
  return (
    <section className="py-7.5 text-center">
      <h2 className="font-en text-40 leading-tight font-normal">{text.title}</h2>
      <div className="mt-4.5 mb-1 font-en text-30">
        <small className="block font-jp text-10.5 tracking-24 text-mute">{text.number}</small>
        <span>{form.receipt}</span>
      </div>
      {summary && <p className="my-p text-mute">{summary}</p>}
      {text.boxes.map((box) => (
        <div
          key={box.title}
          className="mx-auto mt-7 max-w-box border border-soft-line px-5.5 py-4.5 text-left text-12.5"
        >
          <b className="mb-1.5 block font-normal tracking-12">{box.title}</b>
          {box.text}
        </div>
      ))}
      <p className="mt-7 mb-p">
        <ReserveButton asChild tone="ghost">
          <Link to={salon.paths.home}>{text.back}</Link>
        </ReserveButton>
      </p>
    </section>
  );
}
