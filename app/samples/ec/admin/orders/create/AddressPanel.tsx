import { useId } from "react";
import { Input } from "../../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { ordersPage } from "../../../content/office/orders";
import { prefectures } from "../../../content/prefectures";
import { FormRow } from "../../common/FormRow";
import { PageBlock } from "../../page/PageBlock";
import type { AddressDraft, OrderDraft } from "./useOrderDraft";

const text = ordersPage.create;

const fields: { key: keyof AddressDraft; wide?: boolean }[] = [
  { key: "name" },
  { key: "kana" },
  { key: "zip" },
  { key: "pref" },
  { key: "addr1", wide: true },
  { key: "addr2", wide: true },
  { key: "tel" },
];

export function AddressPanel({ address }: { address: OrderDraft["address"] }) {
  const formId = useId();
  return (
    <PageBlock title={text.address}>
      <div className="grid items-start gap-6 @md:grid-cols-2">
        {fields.map(({ key, wide }) => {
          const id = `${formId}-${key}`;
          return (
            <FormRow
              key={key}
              id={id}
              label={text[key]}
              className={wide ? "col-span-full" : undefined}
            >
              {key === "pref" ? (
                <Select
                  value={address.value.pref}
                  onValueChange={(value) => address.set("pref", value)}
                >
                  <SelectTrigger id={id} className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {prefectures.map((pref) => (
                      <SelectItem key={pref} value={pref}>
                        {pref}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id={id}
                  value={address.value[key] ?? ""}
                  onChange={(event) => address.set(key, event.target.value)}
                />
              )}
            </FormRow>
          );
        })}
      </div>
    </PageBlock>
  );
}
