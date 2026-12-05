import { cx } from "~/samples/shared/cx";
import { home } from "../../content/home";
import { h2, lead, sec } from "./ui";

const { price } = home;
const lastPlan = price.head.plans.length - 1;
const hideOnPhone = (i: number) => i === lastPlan && "max-sm:hidden";

const cell = "px-5 text-left align-top max-sm:px-2.5";
const body = `${cell} py-4.5 max-sm:py-3`;
const head = `${cell} border-b-2 border-ink pt-4.5 pb-3 text-11.5 font-normal text-mute max-sm:pt-3`;
const ruled = `${body} border-b border-line`;
const rowHead = "font-bold whitespace-nowrap";

export function Price() {
  return (
    <section className={`${sec} bg-gray`} id={price.id}>
      <h2 className={h2}>{price.title}</h2>
      <p className={lead}>{price.lead}</p>
      <table className="mt-9 w-full bg-white text-13">
        <thead>
          <tr>
            <th className={head}>{price.head.sales}</th>
            {price.head.plans.map((plan, i) => (
              <th key={plan} className={cx(head, hideOnPhone(i))}>
                {plan}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {price.rows.map((row) => (
            <tr key={row.sales}>
              <th className={cx(ruled, rowHead)}>{row.sales}</th>
              {row.fees.map((fee, i) => (
                <td
                  key={fee.monthly + fee.closing}
                  className={cx(
                    ruled,
                    "num text-22 leading-figure font-light tracking-n2 whitespace-nowrap max-sm:text-18",
                    hideOnPhone(i),
                  )}
                >
                  {fee.monthly}
                  <small className="mt-1.5 block text-11 tracking-none text-mute">
                    {fee.closing}
                  </small>
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <th className={cx(body, rowHead)}>{price.custom.sales}</th>
            <td className={`${body} font-normal`} colSpan={price.head.plans.length}>
              {price.custom.text}
            </td>
          </tr>
        </tbody>
      </table>
      <p className="mt-4.5 max-w-notes text-12 text-mute *:font-bold *:text-blue">{price.notes}</p>
    </section>
  );
}
