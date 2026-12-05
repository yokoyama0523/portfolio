import { useState } from "react";
import { adminPage } from "../content/admin";
import type { Coupon } from "../content/catalog";
import { useShop } from "../store/ShopContext";
import { btn, cell, control, fields, head, label as labelClass, note, table, wide } from "../ui";
import { panel, panelTitle, toolControl, tools } from "./ui";

const text = adminPage.settings;

const toNumber = (value: string) => Number(value) || 0;

export function SettingsView() {
  const { settings, admin } = useShop();
  const [shipping, setShipping] = useState(String(settings.shipping));
  const [freeFrom, setFreeFrom] = useState(String(settings.freeShippingFrom));
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");
  const [type, setType] = useState<Coupon["type"]>("rate");
  const [value, setValue] = useState("");
  const [label, setLabel] = useState("");

  const saveShipping = () => {
    admin.saveSettings({
      ...settings,
      shipping: toNumber(shipping),
      freeShippingFrom: toNumber(freeFrom),
    });
    setMessage(text.saved);
  };

  const removeCoupon = (key: string) => {
    const { [key]: _removed, ...coupons } = settings.coupons;
    admin.saveSettings({ ...settings, coupons });
  };

  const addCoupon = () => {
    const key = code.trim().toUpperCase();
    if (!key) return;
    admin.saveSettings({
      ...settings,
      coupons: {
        ...settings.coupons,
        [key]: { type, value: toNumber(value), label: label.trim() || key },
      },
    });
    setCode("");
  };

  const reset = () => {
    if (!window.confirm(text.resetConfirm)) return;
    admin.reset();
  };

  return (
    <>
      <div className={panel}>
        <h2 className={panelTitle}>{text.shippingTitle}</h2>
        <div className={`${fields} max-w-box`}>
          <div>
            <label className={labelClass} htmlFor="sship">
              {text.shipping}
            </label>
            <input
              className={control}
              type="number"
              id="sship"
              value={shipping}
              onChange={(event) => setShipping(event.target.value)}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="sfree">
              {text.freeFrom}
            </label>
            <input
              className={control}
              type="number"
              id="sfree"
              value={freeFrom}
              onChange={(event) => setFreeFrom(event.target.value)}
            />
          </div>
          <div className={wide}>
            <button type="button" className={btn("ink", "sm")} onClick={saveShipping}>
              {text.save}
            </button>{" "}
            <span className={note}>{message}</span>
          </div>
        </div>
      </div>
      <div className={panel}>
        <h2 className={panelTitle}>{text.couponsTitle}</h2>
        <table className={table}>
          <thead>
            <tr>
              {text.couponColumns.map((column) => (
                <th key={column} className={head}>
                  {column}
                </th>
              ))}
              <th className={head} />
            </tr>
          </thead>
          <tbody>
            {Object.entries(settings.coupons).map(([key, coupon]) => (
              <tr key={key}>
                <td className={`${cell} font-en font-medium`}>{key}</td>
                <td className={cell}>
                  {coupon.type === "rate" ? text.rateOff(coupon.value) : text.freeShipping}
                </td>
                <td className={cell}>{coupon.label}</td>
                <td className={cell}>
                  <button
                    type="button"
                    className="text-11.5 text-sale"
                    onClick={() => removeCoupon(key)}
                  >
                    {text.remove}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={`${tools} mt-3`}>
          <input
            type="text"
            className={`${toolControl} uppercase`}
            placeholder={text.codePlaceholder}
            aria-label={text.codePlaceholder}
            value={code}
            onChange={(event) => setCode(event.target.value)}
          />
          <select
            className={toolControl}
            aria-label={text.couponColumns[1]}
            value={type}
            onChange={(event) => setType(event.target.value as Coupon["type"])}
          >
            {text.types.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <input
            type="number"
            className={`${toolControl} w-20`}
            placeholder={text.valuePlaceholder}
            aria-label={text.types[0].label}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
          <input
            type="text"
            className={toolControl}
            placeholder={text.labelPlaceholder}
            aria-label={text.labelPlaceholder}
            value={label}
            onChange={(event) => setLabel(event.target.value)}
          />
          <button type="button" className={btn("ink", "sm")} onClick={addCoupon}>
            {text.add}
          </button>
        </div>
      </div>
      <div className={panel}>
        <h2 className={panelTitle}>{text.demoTitle}</h2>
        <p className={note}>{text.demoText}</p>
        <button type="button" className={`${btn("g", "sm")} mt-2.5`} onClick={reset}>
          {text.reset}
        </button>
      </div>
    </>
  );
}
