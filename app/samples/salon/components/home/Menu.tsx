import { Fragment } from "react";
import { home } from "../../content/home";
import { wide } from "../../ui";
import { h2, section } from "./ui";

const { menu } = home;
const lastColumn = menu.columns.length - 1;
const cell = "border-b border-rule py-3 align-top";

export function Menu() {
  return (
    <section className={`${section} bg-sage`} id={menu.id}>
      <h2 className={h2}>{menu.title}</h2>
      <div className="mt-list grid grid-cols-two gap-menu max-md:grid-cols-one max-md:gap-3">
        {menu.columns.map((groups, column) => (
          <div key={groups[0].title}>
            {groups.map((group) => (
              <Fragment key={group.title}>
                <h3 className={`${wide} mt-8 mb-1.5 text-13 tracking-2 first:mt-0`}>
                  {group.title}
                </h3>
                <table className="w-full border-collapse">
                  <tbody>
                    {group.items.map((item) => (
                      <tr key={item.name}>
                        <td className={cell}>
                          {item.name}
                          {item.note && (
                            <small className="block text-11 text-sage-ink">{item.note}</small>
                          )}
                        </td>
                        <td
                          className={`${cell} text-right font-en text-14 tracking-none whitespace-nowrap`}
                        >
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Fragment>
            ))}
            {column === lastColumn && (
              <p className="mt-7 max-w-note text-11.5 text-sage-note">{menu.note}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
