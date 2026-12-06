import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "../../components/ui/field";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { ordersPage, returnReasons } from "../../content/office/orders";
import type { ReturnKind } from "../../store/office/types";
import { productById } from "../../store/pricing";
import type { Order } from "../../store/types";
import { FormDialog } from "../common/FormDialog";
import { FormRow } from "../common/FormRow";
import { NOT_RETURNABLE, type ReturnDraft, useReturns } from "./useReturns";

const text = ordersPage.returns;
const form = text.create;
const kinds = Object.keys(text.kinds) as ReturnKind[];

type Props = { order: Order; open: boolean; onOpenChange: (open: boolean) => void };

const blank: ReturnDraft = {
  kind: "exchange",
  reason: returnReasons[0].id,
  picked: [],
  swaps: {},
  note: "",
};

export function ReturnForm({ order, open, onOpenChange }: Props) {
  const returns = useReturns();
  const formId = useId();
  const [draft, setDraft] = useState(blank);
  const [missing, setMissing] = useState(false);
  const set = <K extends keyof ReturnDraft>(key: K, value: ReturnDraft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));

  const toggle = (index: number, on: boolean) => {
    setMissing(false);
    set("picked", on ? [...draft.picked, index] : draft.picked.filter((value) => value !== index));
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={form.title}
      description={order.no}
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {form.cancel}
          </Button>
          <Button type="submit" form={formId}>
            {form.submit}
          </Button>
        </>
      }
    >
      <form
        id={formId}
        className="grid gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.picked.length) {
            setMissing(true);
            return;
          }
          toast.success(form.done(returns.create(order, draft)));
          setDraft(blank);
          onOpenChange(false);
        }}
      >
        <FieldSet>
          <FieldLegend variant="label">{form.kind}</FieldLegend>
          <RadioGroup
            className="flex gap-5"
            value={draft.kind}
            onValueChange={(value) => set("kind", value as ReturnKind)}
          >
            {kinds.map((value) => (
              <Field key={value} orientation="horizontal" className="w-auto">
                <RadioGroupItem id={`${formId}-${value}`} value={value} />
                <FieldLabel htmlFor={`${formId}-${value}`} className="font-normal">
                  {text.kinds[value]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
        </FieldSet>

        <FormRow id={`${formId}-reason`} label={form.reason}>
          <Select value={draft.reason} onValueChange={(value) => set("reason", value)}>
            <SelectTrigger id={`${formId}-reason`} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {returnReasons.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormRow>

        <FieldSet data-invalid={missing || undefined}>
          <FieldLegend variant="label">{form.lines}</FieldLegend>
          <div className="grid gap-2">
            {order.items.map((item, index) => {
              const product = productById[item.id];
              const blocked = NOT_RETURNABLE.includes(item.id);
              const on = draft.picked.includes(index);
              const lineId = `${formId}-line-${index}`;
              return (
                <Field
                  key={`${item.id}|${item.color}|${item.size}`}
                  orientation="horizontal"
                  data-disabled={blocked || undefined}
                  className="rounded-md border px-3 py-2.5"
                >
                  <Checkbox
                    id={lineId}
                    disabled={blocked}
                    checked={on}
                    onCheckedChange={(value) => toggle(index, value === true)}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor={lineId}>{product?.name ?? item.id}</FieldLabel>
                    <FieldDescription>
                      {blocked ? form.notReturnable : `${item.color}　${item.size}　×${item.qty}`}
                    </FieldDescription>
                  </FieldContent>
                  {draft.kind === "exchange" && on && product && product.sizes.length > 1 && (
                    <Select
                      value={draft.swaps[index] ?? item.size}
                      onValueChange={(value) => set("swaps", { ...draft.swaps, [index]: value })}
                    >
                      <SelectTrigger size="sm" aria-label={form.swap}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {product.sizes.map((size) => (
                          <SelectItem key={size} value={size}>
                            {text.swap(size)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </Field>
              );
            })}
          </div>
          {missing && <FieldError>{form.needLine}</FieldError>}
        </FieldSet>

        <FormRow id={`${formId}-note`} label={form.note}>
          <Textarea
            id={`${formId}-note`}
            value={draft.note}
            onChange={(event) => set("note", event.target.value)}
          />
        </FormRow>
      </form>
    </FormDialog>
  );
}
