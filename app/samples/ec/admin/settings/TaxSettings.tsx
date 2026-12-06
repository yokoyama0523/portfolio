import { settingsPage } from "../../content/office/settings";
import { useOffice } from "../../store/office/OfficeContext";
import type { TaxSettings as Tax } from "../../store/office/types";
import { yen } from "../../store/pricing";
import { useToast } from "../../ui/ToastContext";
import { Field, SaveBar, useDraft } from "../kit";
import { control, mute, smallControl } from "../ui";
import { Section, toNumber } from "./parts";

const text = settingsPage.tax;
const EXAMPLE = 198000;
const displays = Object.keys(text.displayOptions) as Tax["display"][];
const roundings = Object.keys(text.roundingOptions) as Tax["rounding"][];
const round = { floor: Math.floor, round: Math.round, ceil: Math.ceil };

const fallback: Tax = { rate: 10, reduced: 8, display: "included", rounding: "floor", invoice: "" };

export function TaxSettings() {
  const office = useOffice();
  const toast = useToast();
  const { draft, set, dirty, reset } = useDraft(office.data?.tax ?? fallback);
  const tax = round[draft.rounding]((EXAMPLE * draft.rate) / (100 + draft.rate));
  const validInvoice = /^T\d{13}$/.test(draft.invoice);
  return (
    <>
      <div className="max-w-auth">
        <Section title={text.rateTitle} lead={text.lead}>
          <div className="flex flex-wrap gap-6">
            {(["rate", "reduced"] as const).map((key) => (
              <div key={key} className="grid gap-1.5">
                <span className={mute}>{text[key]}</span>
                <span className="inline-flex items-center gap-1.5">
                  <input
                    className={smallControl}
                    type="number"
                    min={0}
                    max={30}
                    aria-label={text[key]}
                    value={draft[key]}
                    onChange={(event) => set(key, toNumber(event.target.value))}
                  />
                  <span className={mute}>{text.percent}</span>
                </span>
              </div>
            ))}
          </div>
          <p className={mute}>{text.reducedNote}</p>
          <p className="font-en text-12.5 tabular-nums">{text.example(yen(EXAMPLE), yen(tax))}</p>
        </Section>
        <Section title={text.display}>
          <fieldset className="grid gap-2">
            <legend className="sr-only">{text.display}</legend>
            {displays.map((value) => (
              <label key={value} className="flex items-center gap-2.5 text-12.5">
                <input
                  type="radio"
                  name="display"
                  className="size-3.5 accent-ink"
                  checked={draft.display === value}
                  onChange={() => set("display", value)}
                />
                {text.displayOptions[value]}
              </label>
            ))}
            <p className={`${mute} mt-1`}>{text.displayNote}</p>
          </fieldset>
          <hr className="border-line" />
          <fieldset className="grid gap-2">
            <legend className={`${mute} mb-2`}>{text.rounding}</legend>
            <div className="flex flex-wrap gap-5">
              {roundings.map((value) => (
                <label key={value} className="flex items-center gap-2.5 text-12.5">
                  <input
                    type="radio"
                    name="rounding"
                    className="size-3.5 accent-ink"
                    checked={draft.rounding === value}
                    onChange={() => set("rounding", value)}
                  />
                  {text.roundingOptions[value]}
                </label>
              ))}
            </div>
          </fieldset>
        </Section>
        <Section title={text.invoiceTitle}>
          <Field label={text.invoice} hint={text.invoiceHint}>
            <input
              className={`${control} font-en tracking-4`}
              value={draft.invoice}
              aria-invalid={draft.invoice && !validInvoice ? true : undefined}
              onChange={(event) =>
                set("invoice", event.target.value.toUpperCase().replace(/[^T0-9]/g, ""))
              }
            />
          </Field>
        </Section>
      </div>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          office.update("tax", () => draft);
          toast(settingsPage.saved);
        }}
      />
    </>
  );
}
