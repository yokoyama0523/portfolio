import { measurementLabels, type Product } from "../content/catalog";
import { itemPage } from "../content/item";
import { note } from "../ui";

const cell = "border border-line px-2 py-1.5 text-center";
const head = `${cell} bg-bg font-medium`;

const SKIP = "-";

export function Measurements({ product }: { product: Product }) {
  const labels = measurementLabels[product.category] ?? [];
  const rows = Object.entries(product.measurements);
  if (rows.length === 0) return <p className={note}>{itemPage.shoesNote}</p>;
  const shown = labels.map((label, i) => ({ label, i })).filter((column) => column.label !== SKIP);
  return (
    <table className="w-full text-12">
      <tbody>
        <tr>
          <th className={head}>{itemPage.sizeColumn}</th>
          {shown.map((column) => (
            <th key={column.label} className={head}>
              {column.label}
            </th>
          ))}
        </tr>
        {rows.map(([size, values]) => (
          <tr key={size}>
            <th className={head}>{size}</th>
            {shown.map((column) => (
              <td key={column.label} className={cell}>
                {values[column.i]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
