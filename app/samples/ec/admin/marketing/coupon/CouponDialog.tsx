import { useId, useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { categories } from "../../../content/catalog";
import { marketingPage } from "../../../content/office/marketing";
import { officeCommon } from "../../../content/office/nav";
import { paths } from "../../../content/paths";
import type { Coupon, CouponKind, Order } from "../../../store/types";
import { FilterSelect } from "../../common/FilterSelect";
import { FormDialog } from "../../common/FormDialog";
import { FormRow } from "../../common/FormRow";
import { NumberInput } from "../../common/NumberInput";
import { SwitchRow } from "../../common/SwitchRow";

const text = marketingPage.coupons;
const editor = text.editor;
const toggles = ["once", "members", "active"] as const;

type Props = {
  coupon?: Coupon;
  blank: Coupon;
  used: Order[];
  onSave: (draft: Coupon, original?: Coupon) => string;
  onClose: () => void;
};

export function CouponDialog({ coupon, blank, used, onSave, onClose }: Props) {
  const formId = useId();
  const [draft, setDraft] = useState<Coupon>(coupon ?? blank);
  const [problem, setProblem] = useState("");
  const set = <K extends keyof Coupon>(key: K, value: Coupon[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));
  const field = (key: string) => `${formId}-${key}`;

  return (
    <FormDialog
      open
      onOpenChange={(open) => open || onClose()}
      title={coupon ? editor.editTitle : editor.newTitle}
      wide
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            {marketingPage.cancel}
          </Button>
          <Button type="submit" form={formId}>
            {editor.save}
          </Button>
        </>
      }
    >
      <form
        id={formId}
        className="grid gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          const error = onSave(draft, coupon);
          if (error) {
            setProblem(error);
            return;
          }
          toast.success(editor.saved);
          onClose();
        }}
      >
        <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
          <FormRow
            id={field("code")}
            label={editor.code}
            hint={editor.codeHint}
            error={problem || undefined}
          >
            <Input
              id={field("code")}
              className="font-en tracking-4 uppercase"
              value={draft.code}
              aria-invalid={problem ? true : undefined}
              onChange={(event) => {
                setProblem("");
                set("code", event.target.value.replace(/[^0-9a-z]/gi, ""));
              }}
            />
          </FormRow>
          <FormRow id={field("name")} label={editor.name}>
            <Input
              id={field("name")}
              value={draft.name}
              onChange={(event) => set("name", event.target.value)}
            />
          </FormRow>
          <FormRow id={field("kind")} label={editor.kind}>
            <FilterSelect
              id={field("kind")}
              className="w-full"
              label={editor.kind}
              value={draft.kind}
              onChange={(value) => set("kind", value as CouponKind)}
              options={text.kinds.map((kind) => ({ value: kind.id, label: kind.label }))}
            />
          </FormRow>
          {draft.kind !== "shipping" && (
            <FormRow id={field("value")} label={editor.value}>
              <NumberInput
                id={field("value")}
                value={draft.value}
                onChange={(value) =>
                  set("value", draft.kind === "percent" ? Math.min(100, value) : value)
                }
                unit={draft.kind === "percent" ? "%" : officeCommon.yen}
              />
            </FormRow>
          )}
          <FormRow id={field("minimum")} label={editor.minimum}>
            <NumberInput
              id={field("minimum")}
              value={draft.minimum}
              onChange={(value) => set("minimum", value)}
              unit={officeCommon.yen}
            />
          </FormRow>
          <FormRow id={field("target")} label={editor.target}>
            <FilterSelect
              id={field("target")}
              className="w-full"
              label={editor.target}
              value={draft.target}
              onChange={(value) => set("target", value)}
              allLabel={editor.allCategories}
              options={categories.map((item) => ({ value: item.id, label: item.ja }))}
            />
          </FormRow>
          <FormRow id={field("starts")} label={editor.starts}>
            <Input
              id={field("starts")}
              className="font-en"
              type="date"
              value={draft.starts}
              onChange={(event) => set("starts", event.target.value)}
            />
          </FormRow>
          <FormRow id={field("ends")} label={editor.ends}>
            <Input
              id={field("ends")}
              className="font-en"
              type="date"
              min={draft.starts}
              value={draft.ends}
              onChange={(event) => set("ends", event.target.value)}
            />
          </FormRow>
          <FormRow id={field("limit")} label={editor.limit} hint={editor.limitHint}>
            <NumberInput
              id={field("limit")}
              value={draft.limit}
              onChange={(value) => set("limit", value)}
              unit={officeCommon.times}
            />
          </FormRow>
        </div>
        <div className="grid gap-3 border-t pt-4">
          {toggles.map((key) => (
            <SwitchRow
              key={key}
              checked={draft[key]}
              onChange={(value) => set(key, value)}
              label={editor[key]}
            />
          ))}
        </div>
        {coupon && (
          <section className="grid gap-2 border-t pt-4">
            <h3 className="text-sm font-medium">{editor.orders}</h3>
            {used.length ? (
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                {used.map((order) => (
                  <li key={order.no}>
                    <Link
                      className="font-en underline-offset-4 hover:underline"
                      to={paths.admin("orders", "detail", order.no)}
                    >
                      {order.no}
                    </Link>
                    <span className="ml-1.5 text-muted-foreground">{order.name}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">{editor.noOrders}</p>
            )}
          </section>
        )}
      </form>
    </FormDialog>
  );
}
