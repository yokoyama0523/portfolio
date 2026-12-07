import { useId } from "react";
import { toast } from "sonner";
import { Field, FieldLabel, FieldLegend, FieldSet } from "../../components/ui/field";
import { Input } from "../../components/ui/input";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Separator } from "../../components/ui/separator";
import { settingsPage } from "../../content/office/settings";
import type { TaxSettings as Tax } from "../../store/office/types";
import { yen } from "../../store/pricing";
import { FormRow } from "../common/FormRow";
import { LeaveGuard } from "../common/LeaveGuard";
import { NumberInput } from "../common/NumberInput";
import { DiscardItem } from "../page/DiscardItem";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import { SaveButton } from "../page/SaveButton";
import type { ScreenProps } from "../screens";
import { TAX_EXAMPLE, useTaxSettings } from "./useTaxSettings";

const text = settingsPage.tax;
const rates = ["rate", "reduced"] as const;
const displays: Tax["display"][] = ["included", "excluded"];
const roundings: Tax["rounding"][] = ["floor", "round", "ceil"];

export function TaxSettings({ title }: ScreenProps) {
  const formId = useId();
  const field = (key: string) => `${formId}-${key}`;
  const tax = useTaxSettings();
  const { draft, set } = tax;
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar menu={<DiscardItem dirty={tax.dirty} onDiscard={tax.reset} />}>
        <SaveButton
          dirty={tax.dirty}
          onSave={() => {
            tax.save();
            toast.success(settingsPage.saved);
          }}
        />
      </PageActionBar>
      <PageLayout>
        <PageBlock title={text.rateTitle} description={text.reducedNote}>
          <div className="grid gap-6">
            <div className="flex flex-wrap gap-6">
              {rates.map((key) => (
                <FormRow key={key} id={field(key)} label={text[key]} className="w-28">
                  <NumberInput
                    id={field(key)}
                    value={draft[key]}
                    unit={text.percent}
                    grouped={false}
                    onChange={(value) => set(key, Math.min(30, value))}
                  />
                </FormRow>
              ))}
            </div>
            <p className="font-en text-sm tabular-nums">
              {text.example(yen(TAX_EXAMPLE), yen(tax.exampleTax))}
            </p>
          </div>
        </PageBlock>
        <PageBlock title={text.display} description={text.displayLead}>
          <div className="grid gap-6">
            <FieldSet>
              <FieldLegend className="sr-only">{text.display}</FieldLegend>
              <RadioGroup
                value={draft.display}
                onValueChange={(value) => set("display", value as Tax["display"])}
              >
                {displays.map((value) => (
                  <Field key={value} orientation="horizontal">
                    <RadioGroupItem id={field(value)} value={value} />
                    <FieldLabel htmlFor={field(value)} className="font-normal">
                      {text.displayOptions[value]}
                    </FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
              <p className="text-sm text-muted-foreground">{text.displayNote}</p>
            </FieldSet>
            <Separator />
            <FieldSet>
              <FieldLegend variant="label">{text.rounding}</FieldLegend>
              <RadioGroup
                className="flex flex-wrap gap-5"
                value={draft.rounding}
                onValueChange={(value) => set("rounding", value as Tax["rounding"])}
              >
                {roundings.map((value) => (
                  <Field key={value} orientation="horizontal" className="w-auto">
                    <RadioGroupItem id={field(value)} value={value} />
                    <FieldLabel htmlFor={field(value)} className="font-normal">
                      {text.roundingOptions[value]}
                    </FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
            </FieldSet>
          </div>
        </PageBlock>
        <PageBlock title={text.invoiceTitle} description={text.invoiceLead}>
          <div className="grid gap-6">
            <FormRow
              id={field("invoice")}
              label={text.invoice}
              hint={text.invoiceHint}
              error={tax.invoiceInvalid ? text.invoiceError : undefined}
            >
              <Input
                id={field("invoice")}
                className="font-en tracking-wider"
                value={draft.invoice}
                aria-invalid={tax.invoiceInvalid || undefined}
                onChange={(event) => tax.setInvoice(event.target.value)}
              />
            </FormRow>
          </div>
        </PageBlock>
      </PageLayout>
      <LeaveGuard when={tax.dirty} />
    </Page>
  );
}
