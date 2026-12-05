import { Link } from "react-router";
import { jpDate } from "~/samples/shared/dates";
import { consult } from "../content/consult";
import { office } from "../content/office";
import { ghost } from "./ui";
import type { ConsultForm } from "./useConsultForm";

const text = consult.done;

const box = "mx-auto mt-6.5 max-w-cal border border-line bg-white px-5.5 py-4.5 text-left text-13";
const boxTitle = "mb-1.5 block font-jp text-15 font-normal";

export function DonePane({ form }: { form: ConsultForm }) {
  const { date, time, values } = form;
  return (
    <section className="py-7.5 text-center">
      <h2 className="font-jp text-24 font-bold">{text.title}</h2>
      <div className="mt-4 mb-1 font-jp text-36 font-light">
        <small className="block font-jp text-11 tracking-14 text-mute">{text.number}</small>
        <span>{form.receipt}</span>
      </div>
      {date && (
        <p className="my-p text-mute">
          {jpDate(date)}　{time}
          {consult.schedule.from}　／　{values.how}　／　{values.topic}
        </p>
      )}
      <div className={box}>
        <b className={boxTitle}>{text.bring.title}</b>
        <ul className="list-disc pl-bullet">
          {text.bring.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className={box}>
        <b className={boxTitle}>{text.online.title}</b>
        {text.online.text}
      </div>
      <p className="mt-7 mb-p">
        <Link className={ghost} to={office.paths.home}>
          {text.back}
        </Link>
      </p>
    </section>
  );
}
