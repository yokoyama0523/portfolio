import { XIcon } from "lucide-react";
import { listPage as text } from "../../content/list";
import type { Filters } from "../../store/filter";
import { PlainButton } from "../PlainButton";

type Props = { filters: Filters; onChange: (patch: Partial<Filters>) => void };

export function FilterChips({ filters, onChange }: Props) {
  const chips = [
    ...filters.colors.map((color) => ({
      label: color,
      patch: { colors: filters.colors.filter((c) => c !== color) },
    })),
    ...filters.sizes.map((size) => ({
      label: text.chips.size(size),
      patch: { sizes: filters.sizes.filter((s) => s !== size) },
    })),
    ...(filters.price
      ? [
          {
            label: text.prices.find((p) => p.value === filters.price)?.label ?? "",
            patch: { price: "" },
          },
        ]
      : []),
    ...(filters.inStock ? [{ label: text.chips.inStock, patch: { inStock: false } }] : []),
    ...(filters.q ? [{ label: text.chips.search(filters.q), patch: { q: "" } }] : []),
  ];
  return (
    <div className="flex flex-wrap gap-1.5">
      {chips.map((chip) => (
        <PlainButton
          key={chip.label}
          type="button"
          className="gap-1 rounded-pill border border-line px-2.5 py-0.75 text-11.5"
          aria-label={text.chips.remove(chip.label)}
          onClick={() => onChange(chip.patch)}
        >
          {chip.label}
          <XIcon className="size-3 text-mute" aria-hidden="true" />
        </PlainButton>
      ))}
    </div>
  );
}
