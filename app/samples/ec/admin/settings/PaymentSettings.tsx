import { useId } from "react";
import { toast } from "sonner";
import { Checkbox } from "../../components/ui/checkbox";
import { Field, FieldLabel, FieldLegend, FieldSet } from "../../components/ui/field";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { adminPage } from "../../content/admin";
import { settingsPage } from "../../content/office/settings";
import { allBrands } from "../../content/shipping";
import { yen } from "../../store/pricing";
import type { Capture } from "../../store/types";
import { FormRow } from "../common/FormRow";
import { LeaveGuard } from "../common/LeaveGuard";
import { NumberInput } from "../common/NumberInput";
import { StatusBadge } from "../common/StatusBadge";
import { SwitchRow } from "../common/SwitchRow";
import { DiscardItem } from "../page/DiscardItem";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import { SaveButton } from "../page/SaveButton";
import type { ScreenProps } from "../screens";
import { paymentMethods, useShopSettings } from "./useShopSettings";

const text = settingsPage.payments;
const cod = adminPage.settings.payment;
const units = adminPage.settings;
const captures: Capture[] = ["order", "ship"];

export function PaymentSettings({ title }: ScreenProps) {
  const formId = useId();
  const field = (key: string) => `${formId}-${key}`;
  const settings = useShopSettings();
  const { draft, patch } = settings;
  const cvsOn = draft.methods.includes("cvs");

  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar menu={<DiscardItem dirty={settings.dirty} onDiscard={settings.reset} />}>
        <SaveButton
          dirty={settings.dirty}
          onSave={() => {
            settings.save();
            toast.success(settingsPage.saved);
          }}
        />
      </PageActionBar>
      <PageLayout>
        <PageBlock title={text.methods} description={text.methodsLead}>
          <div className="grid gap-6">
            <div className="grid gap-4">
              {paymentMethods.map((method) => (
                <SwitchRow
                  key={method}
                  checked={draft.methods.includes(method)}
                  disabled={method === "card"}
                  label={text.methodNames[method]}
                  onChange={(on) => settings.toggleMethod(method, on)}
                />
              ))}
            </div>
            <p className="flex flex-wrap items-center gap-2 border-t pt-4 text-sm">
              <span className="text-muted-foreground">{text.providerTitle}</span>
              <StatusBadge tone="ok">{text.provider}</StatusBadge>
            </p>
          </div>
        </PageBlock>

        <PageBlock title={text.card} description={text.cardLead}>
          <div className="grid gap-6">
            <FieldSet>
              <FieldLegend variant="label">{text.brands}</FieldLegend>
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {allBrands.map((brand) => (
                  <Field key={brand} orientation="horizontal" className="w-auto">
                    <Checkbox
                      id={field(brand)}
                      checked={draft.brands.includes(brand)}
                      onCheckedChange={(on) => settings.toggleBrand(brand, on === true)}
                    />
                    <FieldLabel htmlFor={field(brand)} className="font-en font-normal">
                      {brand}
                    </FieldLabel>
                  </Field>
                ))}
              </div>
            </FieldSet>
            <SwitchRow
              checked={draft.secure}
              label={text.secure}
              hint={text.secureNote}
              onChange={(secure) => patch({ secure })}
            />
            <FieldSet>
              <FieldLegend variant="label">{text.capture}</FieldLegend>
              <RadioGroup
                value={draft.capture}
                onValueChange={(value) => patch({ capture: value as Capture })}
              >
                {captures.map((capture) => (
                  <Field key={capture} orientation="horizontal">
                    <RadioGroupItem id={field(capture)} value={capture} />
                    <FieldLabel htmlFor={field(capture)} className="font-normal">
                      {text.captureOptions[capture]}
                    </FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
              <p className="text-sm text-muted-foreground">{text.captureNote}</p>
            </FieldSet>
          </div>
        </PageBlock>

        <PageBlock title={text.cvs} description={text.cvsLead}>
          <div className="grid gap-6">
            <FormRow id={field("cvsDays")} label={text.cvsDays} hint={text.cvsNote}>
              <div>
                <NumberInput
                  id={field("cvsDays")}
                  className="w-40"
                  value={draft.cvsDays}
                  unit={text.cvsDaysUnit}
                  min={1}
                  disabled={!cvsOn}
                  onChange={(cvsDays) => patch({ cvsDays })}
                />
              </div>
            </FormRow>
          </div>
        </PageBlock>

        <PageBlock title={cod.title} description={cod.text}>
          <div className="grid gap-6">
            <div className="-mx-6 border-y border-border/50">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-6">{cod.columns.upTo}</TableHead>
                    <TableHead className="px-6 text-right">{cod.columns.fee}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {draft.codTiers.map((tier) => (
                    <TableRow key={tier.upTo} className="hover:bg-transparent">
                      <TableCell className="px-6 font-en tabular-nums">
                        {cod.upTo(yen(tier.upTo))}
                      </TableCell>
                      <TableCell className="w-40 px-6">
                        <NumberInput
                          label={`${cod.upTo(yen(tier.upTo))} ${cod.columns.fee}`}
                          value={tier.fee}
                          unit={units.yen}
                          onChange={(fee) => settings.setTier(tier.upTo, { fee })}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="grid items-start gap-6 @md:grid-cols-2">
              <FormRow id={field("limit")} label={cod.payLimit}>
                <NumberInput
                  id={field("limit")}
                  value={draft.payLimit}
                  unit={units.yen}
                  onChange={(payLimit) => patch({ payLimit })}
                />
              </FormRow>
            </div>
          </div>
        </PageBlock>
      </PageLayout>
      <LeaveGuard when={settings.dirty} />
    </Page>
  );
}
