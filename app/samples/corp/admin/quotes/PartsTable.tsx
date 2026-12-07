import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { adminPage } from "../../content/admin";
import type { Part } from "../../store/office";

const text = adminPage.quote;

export function PartsTable({ parts }: { parts: Part[] }) {
  if (!parts.length)
    return <p className="px-5 py-6 text-sm text-muted-foreground">{text.asDrawn}</p>;
  return (
    <Table>
      <TableHeader className="bg-muted/60">
        <TableRow className="hover:bg-transparent">
          <TableHead className="h-9 pl-5 text-xs text-muted-foreground">
            {text.parts.name}
          </TableHead>
          <TableHead className="h-9 text-xs text-muted-foreground">{text.parts.material}</TableHead>
          <TableHead className="h-9 text-right text-xs text-muted-foreground">
            {text.parts.quantity}
          </TableHead>
          <TableHead className="h-9 pr-5 pl-6 text-xs text-muted-foreground">
            {text.parts.finish}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {parts.map((part) => (
          <TableRow key={part.name} className="hover:bg-transparent">
            <TableCell className="py-3 pl-5 font-medium whitespace-normal">{part.name}</TableCell>
            <TableCell className="py-3">{part.material}</TableCell>
            <TableCell className="py-3 text-right tabular-nums">
              {text.pieces(part.quantity)}
            </TableCell>
            <TableCell className="py-3 pr-5 pl-6">
              {part.finish === text.noFinish ? (
                <span className="text-muted-foreground">{part.finish}</span>
              ) : (
                part.finish
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
