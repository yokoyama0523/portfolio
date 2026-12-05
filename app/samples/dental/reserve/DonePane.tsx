import { Link } from "react-router";
import { jpDate } from "~/samples/shared/dates";
import { btn } from "../components/ui";
import { clinic } from "../content/clinic";
import { reserve } from "../content/reserve";
import type { ReserveForm } from "./useReserveForm";

const text = reserve.done;
const box = "mt-3.5 rounded-box bg-mist px-6 py-5 text-14 leading-body";
const boxTitle = "mb-1 block font-min font-semibold tracking-10";

export function DonePane({ form }: { form: ReserveForm }) {
  return (
    <section>
      <h2 className="mb-6 font-min text-24 leading-relaxed font-semibold tracking-12">
        {text.title}
      </h2>
      <div className="mb-2 inline-block rounded-box border border-ink px-6 py-3.5">
        <small className="block text-12 leading-relaxed text-ink-2">{text.number}</small>
        <span className="font-min text-26 leading-snug font-semibold tracking-12">
          {form.receipt}
        </span>
      </div>
      {form.date && (
        <p className="mt-3 mb-7 text-15">{`${jpDate(form.date)}　${form.time}　／　${form.menu}`}</p>
      )}
      <div className={box}>
        <b className={boxTitle}>{text.bring.title}</b>
        <ul>
          {text.bring.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className={box}>
        <b className={boxTitle}>{text.place.title}</b>
        {text.place.text}
      </div>
      <p className="mt-9">
        <Link className={btn({ line: true })} to={clinic.paths.home}>
          {text.back}
        </Link>
      </p>
    </section>
  );
}
