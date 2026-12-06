import type { ReactNode } from "react";
import { Link } from "react-router";
import { PillButton } from "../components/PillButton";
import { clinic } from "../content/clinic";
import { reserve } from "../content/reserve";
import { jpDate } from "../lib/dates";
import type { ReserveForm } from "./useReserveForm";

const text = reserve.done;

function InfoBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-3.5 rounded-box bg-mist px-6 py-5 text-14 leading-body">
      <b className="mb-1 block font-min font-semibold tracking-10">{title}</b>
      {children}
    </div>
  );
}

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
      <InfoBox title={text.bring.title}>
        <ul>
          {text.bring.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </InfoBox>
      <InfoBox title={text.place.title}>{text.place.text}</InfoBox>
      <p className="mt-9">
        <PillButton asChild tone="line">
          <Link to={clinic.paths.home}>{text.back}</Link>
        </PillButton>
      </p>
    </section>
  );
}
