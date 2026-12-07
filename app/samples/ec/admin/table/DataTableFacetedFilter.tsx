import { ListFilterIcon, XIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "../../components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "../../components/ui/popover";
import { officeCommon as text } from "../../content/office/nav";
import { cn } from "../../lib/utils";

export type FacetOption = { value: string; label: string; count?: number };

type Props = {
  title: string;
  options: FacetOption[];
  value: string[];
  onChange: (next: string[]) => void;
};

export function DataTableFacetedFilter({ title, options, value, onChange }: Props) {
  const picked = new Set(value);
  const labels = options.filter((option) => picked.has(option.value)).map((item) => item.label);
  const summary = labels.length > 2 ? text.selected(labels.length) : labels.join("、");
  const toggle = (option: string) =>
    onChange(picked.has(option) ? value.filter((item) => item !== option) : [...value, option]);

  return (
    <div className="inline-flex">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={cn(
              "h-8 gap-1 px-2 font-normal",
              picked.size ? "rounded-r-none" : "border-dashed",
            )}
          >
            <ListFilterIcon className="size-3 text-muted-foreground" />
            <span className="max-w-50 truncate">{title}</span>
            {picked.size > 0 && (
              <span className="max-w-50 truncate text-muted-foreground">{summary}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto min-w-50 max-w-75 p-0" align="start">
          <Command>
            {options.length > 5 && <CommandInput placeholder={title} />}
            <CommandList>
              <CommandEmpty>{text.noMatch}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    onSelect={() => toggle(option.value)}
                  >
                    <Checkbox
                      checked={picked.has(option.value)}
                      className="pointer-events-none"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                    <span>{option.label}</span>
                    {option.count !== undefined && (
                      <span className="ml-auto pl-4 font-en text-xs text-muted-foreground tabular-nums">
                        {option.count}
                      </span>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
              {picked.size > 0 && (
                <>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandItem onSelect={() => onChange([])} className="justify-center">
                      {text.filterClear}
                    </CommandItem>
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {picked.size > 0 && (
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-7 rounded-l-none border-l-0 px-0"
          aria-label={text.filterClearOf(title)}
          onClick={() => onChange([])}
        >
          <XIcon className="size-3.5 text-muted-foreground" />
        </Button>
      )}
    </div>
  );
}
