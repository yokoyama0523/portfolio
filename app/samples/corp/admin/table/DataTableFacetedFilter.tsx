import { ListFilterIcon, XIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "../../components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "../../components/ui/popover";
import { adminPage } from "../../content/admin";
import { cn } from "../../lib/utils";

const text = adminPage.table;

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
            className={cn("h-8 gap-1.5 px-2.5 font-normal", !picked.size && "border-dashed")}
          >
            <ListFilterIcon className="size-3.5 text-muted-foreground" />
            <span>{title}</span>
            {picked.size > 0 && (
              <span className="max-w-40 truncate border-l pl-1.5 font-medium">{summary}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56 p-0" align="start">
          <Command>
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
                      <span className="ml-auto pl-4 text-xs text-muted-foreground tabular-nums">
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
          variant="ghost"
          size="icon-sm"
          className="h-8 w-7"
          aria-label={text.filterClearOf(title)}
          onClick={() => onChange([])}
        >
          <XIcon className="size-3.5 text-muted-foreground" />
        </Button>
      )}
    </div>
  );
}
