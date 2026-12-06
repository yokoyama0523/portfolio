import { Link } from "react-router";
import { categories, swatchOf } from "../../content/catalog";
import { listPage as text } from "../../content/list";
import { newArrivals, paths } from "../../content/paths";
import { cn } from "../../lib/utils";
import { allColors, allSizes, type Filters, writeQuery } from "../../store/filter";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { FilterCheck } from "./FilterCheck";
import { FilterHeading } from "./FilterHeading";

type Props = { filters: Filters; onChange: (patch: Partial<Filters>) => void };

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

export function FilterPanel({ filters, onChange }: Props) {
  const query = writeQuery({ ...filters, page: 1 });
  const categoryLinks = [
    { id: "", name: text.allCategories },
    { id: newArrivals, name: text.titles.isNew },
    ...categories,
  ];
  return (
    <>
      <FilterHeading>{text.headings.category}</FilterHeading>
      <nav aria-label={text.headings.category}>
        <ul>
          {categoryLinks.map((category) => (
            <li key={category.id}>
              <Link
                className={cn(
                  "block py-1 text-12.5 transition-text duration-300 hover:text-ink",
                  filters.cat === category.id
                    ? "text-ink underline underline-offset-4"
                    : "text-mute",
                )}
                to={paths.list(category.id, 1, query)}
                aria-current={filters.cat === category.id ? "page" : undefined}
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <FilterHeading>{text.headings.color}</FilterHeading>
      {allColors.map((color) => (
        <FilterCheck
          key={color}
          id={`color-${color}`}
          checked={filters.colors.includes(color)}
          onChange={() => onChange({ colors: toggle(filters.colors, color) })}
        >
          <i
            className={`inline-block size-3 rounded-circle border border-swatch-edge ${swatchOf(color)}`}
          />
          {color}
        </FilterCheck>
      ))}
      <FilterHeading>{text.headings.size}</FilterHeading>
      <ToggleGroup
        type="multiple"
        value={filters.sizes}
        onValueChange={(sizes) => onChange({ sizes })}
        className="flex flex-wrap justify-start gap-1.5"
        aria-label={text.headings.size}
      >
        {allSizes.map((option) => (
          <ToggleGroupItem
            key={option}
            value={option}
            className="h-auto min-w-0 flex-none rounded-none border border-line px-2.5 py-1 text-12.5 font-normal shadow-none first:rounded-none last:rounded-none hover:bg-transparent hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-w"
          >
            {option}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <FilterHeading>{text.headings.price}</FilterHeading>
      <RadioGroup
        value={filters.price}
        onValueChange={(price) => onChange({ price })}
        className="gap-0"
        aria-label={text.headings.price}
      >
        {text.prices.map((price) => (
          <div key={price.value} className="flex items-center gap-2 py-1 text-12.5">
            <RadioGroupItem
              id={`price-${price.value || "all"}`}
              value={price.value}
              className="size-3.5 border-ink shadow-none"
            />
            <label htmlFor={`price-${price.value || "all"}`} className="cursor-pointer">
              {price.label}
            </label>
          </div>
        ))}
      </RadioGroup>
      <FilterHeading>{text.headings.stock}</FilterHeading>
      <FilterCheck
        id="in-stock"
        checked={filters.inStock}
        onChange={() => onChange({ inStock: !filters.inStock })}
      >
        {text.inStock}
      </FilterCheck>
      <Link
        className="mt-4.5 inline-block border-b border-line text-11.5 text-mute"
        to={paths.list(filters.cat)}
      >
        {text.clear}
      </Link>
    </>
  );
}
