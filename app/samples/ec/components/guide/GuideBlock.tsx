import type { GuideSection } from "../../content/guide";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

type Block = GuideSection["blocks"][number];

const cell = "h-auto border border-line px-2.5 py-2 text-left whitespace-normal";

export function GuideBlock({ block }: { block: Block }) {
  if (block.kind === "p") return <p className="max-w-guide">{block.text}</p>;
  if (block.kind === "list")
    return (
      <ul className="list-disc pl-list">
        {block.items.map((item) => (
          <li key={item} className="my-1 max-w-guide">
            {item}
          </li>
        ))}
      </ul>
    );
  return (
    <Table className="my-2.5 max-w-panel text-12.5">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {block.head.map((head) => (
            <TableHead key={head} className={`${cell} bg-bg font-medium text-ink`}>
              {head}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {block.rows.map((row) => (
          <TableRow key={row[0]} className="hover:bg-transparent">
            {row.map((value, i) => (
              <TableCell key={`${row[0]}-${block.head[i]}`} className={cell}>
                {value}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
