import { adminPage } from "../content/admin";
import { yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { cell, head, table } from "../ui";
import { customerRows } from "./stats";
import { cellRight, headRight, panel } from "./ui";

const text = adminPage.customers;

export function CustomersView() {
  const { users, orders } = useShop();
  return (
    <div className={panel}>
      <table className={table}>
        <thead>
          <tr>
            {text.columns.map((column) => (
              <th key={column.label} className={"right" in column ? headRight : head}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {customerRows(users, orders.all).map((row) => (
            <tr key={row.email}>
              <td className={cell}>{row.user.name}</td>
              <td className={cell}>{row.email}</td>
              <td className={cell}>{row.user.since}</td>
              <td className={cellRight}>{row.count}</td>
              <td className={cellRight}>{yen(row.total)}</td>
              <td className={cell}>{row.last ? row.last.slice(0, 10) : text.none}</td>
              <td className={cell}>{text.addresses(row.user.addresses.length)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
