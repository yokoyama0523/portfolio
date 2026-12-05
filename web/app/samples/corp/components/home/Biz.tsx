import { cx } from "~/samples/shared/cx";
import { Img } from "~/samples/shared/Img";
import { Lines } from "~/samples/shared/Lines";
import { home } from "../../content/home";
import { SectionHead } from "./SectionHead";
import { inner, photo, sec, wrap } from "./ui";

const { biz } = home;

const cell = "pt-4.5 pr-4 text-left align-top";
const head = `${cell} border-b-2 border-ink pb-2.5 text-11.5 font-normal text-mute`;
const body = `${cell} border-b border-line pb-4.5`;
const wideOnly = (i: number) => i >= 2 && "max-md:hidden";

export function Biz() {
  return (
    <section className={sec} id={biz.id}>
      <SectionHead label={biz.label} title={<Lines lines={biz.title} />} text={biz.text} />
      <div className={wrap}>
        <div className={inner}>
          <div>
            <table className="w-full">
              <thead>
                <tr>
                  {biz.columns.map((column, i) => (
                    <th key={column} className={cx(head, wideOnly(i))}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {biz.rows.map((row) => (
                  <tr key={row.no}>
                    <td className={`${body} w-no font-min text-22 text-blue`}>{row.no}</td>
                    <td className={body}>
                      <h3 className="font-min text-18 font-bold whitespace-nowrap">{row.name}</h3>
                    </td>
                    <td className={`${body} text-12.5 text-mute max-md:hidden`}>{row.text}</td>
                    <td className={`${body} text-12.5 whitespace-nowrap max-md:hidden`}>
                      <Lines lines={row.scope} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="relative mt-10 aspect-21/9 overflow-hidden">
            <Img image={biz.image} alt={biz.alt} className={photo} />
            <span className="absolute bottom-0 left-0 bg-ink px-3.5 py-1.5 text-11 tracking-10 text-white">
              {biz.caption}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
