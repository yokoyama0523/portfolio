import { cx } from "~/samples/shared/cx";
import { Img } from "~/samples/shared/Img";
import { home } from "../../content/home";
import { SectionHead } from "./SectionHead";
import { inner, photo, sec, wrap } from "./ui";

const { equip } = home;

const cell = "py-3 pr-4 text-left last:text-right";
const head = `${cell} border-b-2 border-ink text-11.5 font-normal text-mute`;
const body = `${cell} border-b border-line-strong`;
const hide = "max-md:hidden";

export function Equip() {
  return (
    <section className={`${sec} bg-steel`} id={equip.id}>
      <SectionHead label={equip.label} title={equip.title} text={equip.text} />
      <div className={wrap}>
        <div className={inner}>
          <table className="w-full text-13">
            <thead>
              <tr>
                <th className={head}>{equip.columns.name}</th>
                <th className={head}>{equip.columns.model}</th>
                <th className={cx(head, hide)}>{equip.columns.spec}</th>
                <th className={head}>{equip.columns.count}</th>
              </tr>
            </thead>
            <tbody>
              {equip.rows.map((row) => (
                <tr key={row.name}>
                  <td className={body}>{row.name}</td>
                  <td className={body}>{row.model}</td>
                  <td className={cx(body, hide)}>{row.spec}</td>
                  <td className={body}>{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-10 grid grid-cols-three gap-3 max-md:grid-cols-one">
            {equip.photos.map((item) => (
              <figure key={item.caption}>
                <div className="aspect-4/3 overflow-hidden">
                  <Img image={item.image} className={photo} />
                </div>
                <figcaption className="mt-2 text-11.5 text-mute">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
