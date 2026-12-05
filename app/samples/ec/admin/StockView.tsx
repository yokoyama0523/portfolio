import { useState } from "react";
import { Img } from "~/samples/shared/Img";
import { image } from "../assets";
import { StatusPill } from "../components/StatusPill";
import { adminPage } from "../content/admin";
import { categories, products } from "../content/catalog";
import { orderStatus } from "../content/orderStatus";
import { priceOf, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { cell, head, note, table } from "../ui";
import { useToast } from "../ui/ToastContext";
import { CommitInput } from "./CommitInput";
import { skus } from "./stats";
import {
  cellControl,
  cellRight,
  headRight,
  panel,
  thumb,
  toolCheck,
  toolCheckInput,
  toolControl,
  tools,
} from "./ui";

const text = adminPage.stock;
const low = adminPage.lowStock;

const rowClass = (left: number) =>
  left === 0 ? "*:bg-row-out" : left <= low ? "*:bg-row-low" : undefined;

export function StockView() {
  const { stock, admin } = useShop();
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [lowOnly, setLowOnly] = useState(false);
  const keyword = query.toLowerCase();
  const rows = skus(
    products.filter(
      (product) =>
        (!category || product.category === category) &&
        (!keyword || product.name.toLowerCase().includes(keyword)),
    ),
  )
    .map((sku) => ({ ...sku, left: stock(sku.product.id, sku.variant.color, sku.size) }))
    .filter((sku) => !lowOnly || sku.left <= low);

  return (
    <>
      <div className={tools}>
        <input
          className={toolControl}
          type="search"
          placeholder={text.search}
          aria-label={text.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          className={toolControl}
          aria-label={text.allCategories}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">{text.allCategories}</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <label className={toolCheck}>
          <input
            className={toolCheckInput}
            type="checkbox"
            checked={lowOnly}
            onChange={(event) => setLowOnly(event.target.checked)}
          />
          {text.lowOnly}
        </label>
        <span className={note}>{text.count(rows.length)}</span>
      </div>
      <div className={panel}>
        <table className={table}>
          <thead>
            <tr>
              <th className={head} />
              <th className={head}>{text.columns.product}</th>
              <th className={head}>{text.columns.color}</th>
              <th className={head}>{text.columns.size}</th>
              <th className={headRight}>{text.columns.price}</th>
              <th className={head}>{text.columns.stock}</th>
              <th className={head} />
            </tr>
          </thead>
          <tbody>
            {rows.map(({ product, variant, size, left }) => (
              <tr key={`${product.id}|${variant.color}|${size}`} className={rowClass(left)}>
                <td className={cell}>
                  <Img className={`w-8 ${thumb}`} image={image(variant.images[0])} />
                </td>
                <td className={cell}>{product.name}</td>
                <td className={cell}>{variant.color}</td>
                <td className={cell}>{size}</td>
                <td className={cellRight}>{yen(priceOf(product))}</td>
                <td className={cell}>
                  <CommitInput
                    key={left}
                    className={`${cellControl} w-16`}
                    type="number"
                    min={0}
                    defaultValue={left}
                    aria-label={text.stockLabel}
                    onCommit={(value) => {
                      admin.setStock(product.id, variant.color, size, Number(value));
                      toast(text.saved);
                    }}
                  />
                </td>
                <td className={cell}>
                  {left === 0 ? (
                    <StatusPill status={orderStatus.cancelled} label={text.soldOut} />
                  ) : left <= low ? (
                    <StatusPill status={orderStatus.received} label={text.few} />
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
