import { measurementLabels, type Product } from "../content/catalog";
import { itemPage } from "../content/item";
import { Note } from "./Note";
import { Table, TableBody, TableCell, TableHead, TableRow } from "./ui/table";

const cell = "h-auto border border-line px-2 py-1.5 text-center whitespace-normal";
const head = `${cell} bg-bg font-medium text-ink`;

const SKIP = "-";

export function Measurements({ product }: { product: Product }) {
  const labels = measurementLabels[product.category] ?? [];
  const rows = Object.entries(product.measurements);
  if (rows.length === 0) return <Note>{itemPage.shoesNote}</Note>;
  const shown = labels.map((label, i) => ({ label, i })).filter((column) => column.label !== SKIP);
  return (
    <Table className="text-12">
      <TableBody>
        <TableRow className="hover:bg-transparent">
          <TableHead className={head}>{itemPage.sizeColumn}</TableHead>
          {shown.map((column) => (
            <TableHead key={column.label} className={head}>
              {column.label}
            </TableHead>
          ))}
        </TableRow>
        {rows.map(([size, values]) => (
          <TableRow key={size} className="hover:bg-transparent">
            <TableHead scope="row" className={head}>
              {size}
            </TableHead>
            {shown.map((column) => (
              <TableCell key={column.label} className={cell}>
                {values[column.i]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
