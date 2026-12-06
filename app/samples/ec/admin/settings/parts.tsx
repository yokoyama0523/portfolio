import type { ReactNode } from "react";
import { adminPage } from "../../content/admin";
import { card, control, mute, smallControl } from "../ui";

const text = adminPage.settings;

export const toNumber = (value: string) => Number(value.replace(/\D/g, "")) || 0;

const block =
  "grid grid-cols-settings gap-8 border-b border-line py-8 first:pt-0 last:border-b-0 max-md:grid-cols-one max-md:gap-4";
const lead = "mt-2 text-12 leading-cozy text-mute";
const unit = "pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-12 text-mute";
const sectionTitle = "text-14 font-medium";

export function YenInput({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <span className="relative block">
      <input
        className={`${control} w-full pr-9 text-right font-en tabular-nums`}
        type="text"
        inputMode="numeric"
        id={id}
        aria-label={label}
        value={value.toLocaleString("ja-JP")}
        onChange={(event) => onChange(toNumber(event.target.value))}
      />
      <span className={unit}>{text.yen}</span>
    </span>
  );
}

export function YenField(props: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="grid gap-1.5">
      <label className={mute} htmlFor={props.id}>
        {props.label}
      </label>
      <YenInput {...props} />
    </div>
  );
}

export function DaysInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <input
        className={smallControl}
        type="number"
        min={0}
        max={14}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(toNumber(event.target.value))}
      />
      <span className={mute}>{text.dayUnit}</span>
    </span>
  );
}

export function Section({
  title,
  lead: description,
  children,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section className={block}>
      <div>
        <h2 className={sectionTitle}>{title}</h2>
        {description && <p className={lead}>{description}</p>}
      </div>
      <div className={`${card} grid gap-5 p-5`}>{children}</div>
    </section>
  );
}
