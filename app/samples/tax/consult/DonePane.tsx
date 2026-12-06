import type { ReactNode } from "react";
import { Link } from "react-router";
import { consult } from "../content/consult";
import { office } from "../content/office";
import { jpDate } from "../lib/dates";
import { ConsultButton } from "./ConsultButton";
import type { ConsultForm } from "./useConsultForm";

const text = consult.done;

function InfoBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto mt-6.5 max-w-cal border border-line bg-white px-5.5 py-4.5 text-left text-13">
      <b className="mb-1.5 block font-jp text-15 font-normal">{title}</b>
      {children}
    </div>
  );
}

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
      <InfoBox title={text.bring.title}>
        <ul className="list-disc pl-bullet">
          {text.bring.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </InfoBox>
      <InfoBox title={text.online.title}>{text.online.text}</InfoBox>
      <p className="mt-7 mb-p">
        <ConsultButton asChild tone="ghost">
          <Link to={office.paths.home}>{text.back}</Link>
        </ConsultButton>
      </p>
    </section>
  );
}
