import { FileIcon, FileImageIcon, FileTextIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../components/ui/tooltip";
import { adminPage } from "../../content/admin";
import { fileSize } from "../../lib/format";
import type { Drawing } from "../../store/office";

const text = adminPage.quote.drawings;

const iconOf = (name: string) => {
  if (/\.(jpe?g|png)$/i.test(name)) return FileImageIcon;
  if (/\.pdf$/i.test(name)) return FileTextIcon;
  return FileIcon;
};

const extension = (name: string) => name.split(".").pop()?.toUpperCase() ?? "";

export function DrawingList({ drawings }: { drawings: Drawing[] }) {
  if (!drawings.length) return <p className="text-sm text-muted-foreground">{text.empty}</p>;
  return (
    <ul className="grid gap-2">
      {drawings.map((drawing) => {
        const Icon = iconOf(drawing.name);
        return (
          <li key={drawing.name} className="flex items-center gap-3 border px-3 py-2.5">
            <span className="grid size-9 flex-none place-items-center bg-steel">
              <Icon className="size-4.5 text-blue" aria-hidden="true" />
            </span>
            <span className="grid min-w-0 flex-1 leading-tight">
              <span className="truncate font-medium">{drawing.name}</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {extension(drawing.name)}　{fileSize(drawing.size)}
              </span>
            </span>
            <Tooltip>
              <TooltipTrigger asChild>
                <span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled
                    aria-label={text.download(drawing.name)}
                  >
                    {adminPage.common.openFile}
                  </Button>
                </span>
              </TooltipTrigger>
              <TooltipContent>{text.demo}</TooltipContent>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
