import { PlusIcon, XIcon } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { products } from "../../../content/catalog";
import { ordersPage } from "../../../content/office/orders";
import { productById, yen } from "../../../store/pricing";
import { FormRow } from "../../common/FormRow";
import { Thumb } from "../../common/Thumb";
import { PageBlock } from "../../page/PageBlock";
import type { OrderDraft } from "./useOrderDraft";

const text = ordersPage.create;
const [firstProduct] = products;

type Option = { value: string; label: string };

function Choice({
  id,
  label,
  value,
  options,
  onChange,
  className,
}: {
  id: string;
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <FormRow id={id} label={label} className={className}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormRow>
  );
}

export function LinesPanel({ lines }: { lines: OrderDraft["lines"] }) {
  const formId = useId();
  const [productId, setProductId] = useState(firstProduct.id);
  const [color, setColor] = useState(firstProduct.variants[0].color);
  const [size, setSize] = useState(firstProduct.sizes[0]);
  const [qty, setQty] = useState(1);
  const product = productById[productId];
  const left = lines.leftOf({ id: productId, color, size });

  const pickProduct = (id: string) => {
    const next = productById[id];
    setProductId(next.id);
    setColor(next.variants[0].color);
    setSize(next.sizes[0]);
  };

  return (
    <PageBlock title={text.items}>
      <div className="grid gap-4">
        <div className="flex flex-wrap items-end gap-2">
          <Choice
            id={`${formId}-product`}
            label={text.product}
            value={productId}
            onChange={pickProduct}
            className="min-w-0 flex-1 basis-60"
            options={products.map((item) => ({
              value: item.id,
              label: `${item.name}　${yen(item.price)}`,
            }))}
          />
          <Choice
            id={`${formId}-color`}
            label={text.color}
            value={color}
            onChange={setColor}
            className="w-auto"
            options={product.variants.map((variant) => ({
              value: variant.color,
              label: variant.color,
            }))}
          />
          <Choice
            id={`${formId}-size`}
            label={text.size}
            value={size}
            onChange={setSize}
            className="w-auto"
            options={product.sizes.map((item) => ({ value: item, label: item }))}
          />
          <FormRow id={`${formId}-qty`} label={text.qty} className="w-20">
            <Input
              id={`${formId}-qty`}
              type="number"
              min={1}
              max={Math.max(1, left)}
              value={qty}
              onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))}
            />
          </FormRow>
          <Button
            variant="outline"
            disabled={left < qty}
            onClick={() => {
              lines.add({ id: productId, color, size, qty });
              setQty(1);
            }}
          >
            <PlusIcon />
            {text.add}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {left > 0 ? text.left(left) : text.soldOut}
        </p>
        <ul className="grid divide-y border-y">
          {lines.list.map((item, index) => (
            <li
              key={`${item.id}|${item.color}|${item.size}`}
              className="grid grid-cols-line items-center gap-3 py-2.5 text-sm"
            >
              <Thumb id={item.id} color={item.color} className="w-11" />
              <span className="grid min-w-0">
                <span className="truncate">{productById[item.id].name}</span>
                <span className="text-xs text-muted-foreground">
                  {item.color}　{item.size}　×{item.qty}
                </span>
              </span>
              <span className="flex items-center gap-2">
                <span className="font-en tabular-nums">
                  {yen(productById[item.id].price * item.qty)}
                </span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`${productById[item.id].name} ${text.remove}`}
                  onClick={() => lines.remove(index)}
                >
                  <XIcon />
                </Button>
              </span>
            </li>
          ))}
          {lines.list.length === 0 && (
            <li className="py-6 text-center text-sm text-muted-foreground">{text.noItems}</li>
          )}
        </ul>
      </div>
    </PageBlock>
  );
}
