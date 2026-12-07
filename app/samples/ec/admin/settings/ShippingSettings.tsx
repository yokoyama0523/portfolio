import { useId } from "react";
import { toast } from "sonner";
import { Checkbox } from "../../components/ui/checkbox";
import { Field, FieldLabel, FieldLegend, FieldSet } from "../../components/ui/field";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { adminPage } from "../../content/admin";
import { allSlots, islands } from "../../content/shipping";
import { FilterSelect } from "../common/FilterSelect";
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
import { useShopSettings } from "./useShopSettings";

const text = adminPage.settings;
const head = text.shipping.columns;

export function ShippingSettings({ title }: ScreenProps) {
  const formId = useId();
  const field = (key: string) => `${formId}-${key}`;
  const settings = useShopSettings();
  const { draft, patch } = settings;

  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar menu={<DiscardItem dirty={settings.dirty} onDiscard={settings.reset} />}>
        <SaveButton
          dirty={settings.dirty}
          onSave={() => {
            settings.save();
            toast.success(text.saved);
          }}
        />
      </PageActionBar>
      <PageLayout>
        <PageBlock title={text.shipping.title} description={text.shipping.text}>
          <div className="grid gap-6">
            <div className="-mx-6 border-y border-border/50">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="px-6">{head.zone}</TableHead>
                    <TableHead className="text-right">{head.fee}</TableHead>
                    <TableHead className="text-right">{head.days}</TableHead>
                    <TableHead className="px-6 text-center">{head.free}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {draft.zones.map((zone) => (
                    <TableRow key={zone.id} className="hover:bg-transparent">
                      <TableCell className="px-6 whitespace-normal">
                        <span className="block font-medium">{zone.name}</span>
                        {zone.prefs.length > 1 && (
                          <span className="block max-w-caption text-xs leading-relaxed text-muted-foreground">
                            {zone.prefs.join("、")}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="w-36">
                        <NumberInput
                          label={`${zone.name} ${head.fee}`}
                          value={zone.fee}
                          unit={text.yen}
                          onChange={(fee) => settings.setZone(zone.id, { fee })}
                        />
                      </TableCell>
                      <TableCell className="w-28">
                        <NumberInput
                          label={`${zone.name} ${head.days}`}
                          value={zone.days}
                          unit={text.dayUnit}
                          onChange={(days) => settings.setZone(zone.id, { days })}
                        />
                      </TableCell>
                      <TableCell className="px-6 text-center">
                        <Checkbox
                          aria-label={`${zone.name} ${head.free}`}
                          checked={zone.free}
                          onCheckedChange={(free) =>
                            settings.setZone(zone.id, { free: free === true })
                          }
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="grid items-start gap-6 @md:grid-cols-3">
              <FormRow id={field("free")} label={text.shipping.freeFrom}>
                <NumberInput
                  id={field("free")}
                  value={draft.freeFrom}
                  unit={text.yen}
                  onChange={(freeFrom) => patch({ freeFrom })}
                />
              </FormRow>
              <FormRow id={field("island")} label={text.shipping.islandFee}>
                <NumberInput
                  id={field("island")}
                  value={draft.islandFee}
                  unit={text.yen}
                  onChange={(islandFee) => patch({ islandFee })}
                />
              </FormRow>
              <FormRow id={field("islandDays")} label={text.shipping.islandDays}>
                <NumberInput
                  id={field("islandDays")}
                  value={draft.islandDays}
                  unit={text.dayUnit}
                  onChange={(islandDays) => patch({ islandDays })}
                />
              </FormRow>
            </div>
            <div className="text-sm leading-relaxed text-muted-foreground">
              <p>{text.shipping.islands}</p>
              <p className="mt-1 text-foreground">
                {islands.map((island) => island.name).join("、")}
              </p>
            </div>
          </div>
        </PageBlock>

        <PageBlock title={text.delivery.title} description={text.delivery.text}>
          <div className="grid gap-6">
            <div className="grid items-start gap-6 @md:grid-cols-2">
              <FormRow id={field("cutoff")} label={text.delivery.cutoff}>
                <FilterSelect
                  id={field("cutoff")}
                  className="w-full"
                  label={text.delivery.cutoff}
                  value={String(draft.cutoffHour)}
                  onChange={(value) => patch({ cutoffHour: Number(value) })}
                  options={text.delivery.cutoffHours.map((hour) => ({
                    value: String(hour),
                    label: text.delivery.hour(hour),
                  }))}
                />
              </FormRow>
              <FormRow id={field("pick")} label={text.delivery.pickDays}>
                <NumberInput
                  id={field("pick")}
                  value={draft.pickDays}
                  unit={text.dayUnit}
                  onChange={(pickDays) => patch({ pickDays })}
                />
              </FormRow>
            </div>
            <FieldSet>
              <FieldLegend variant="label">{text.delivery.slots}</FieldLegend>
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {allSlots.map((slot) => (
                  <Field key={slot} orientation="horizontal" className="w-auto">
                    <Checkbox
                      id={field(slot)}
                      checked={draft.slots.includes(slot)}
                      onCheckedChange={(on) => settings.toggleSlot(slot, on === true)}
                    />
                    <FieldLabel htmlFor={field(slot)} className="font-normal">
                      {slot}
                    </FieldLabel>
                  </Field>
                ))}
              </div>
            </FieldSet>
          </div>
        </PageBlock>

        <PageBlock title={text.gift.title} description={text.gift.text}>
          <div className="grid gap-6">
            <div className="grid items-start gap-6 @md:grid-cols-2">
              <FormRow id={field("gift")} label={text.gift.fee}>
                <NumberInput
                  id={field("gift")}
                  value={draft.giftFee}
                  unit={text.yen}
                  onChange={(giftFee) => patch({ giftFee })}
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
