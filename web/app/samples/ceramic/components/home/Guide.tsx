import { Reveal } from "~/samples/shared/Reveal";
import { home } from "../../content/home";
import { reveal } from "../../ui";
import { head, headTitle, sec } from "./ui";

const { guide } = home;

const cell = "border-b border-line py-3.5 text-left align-top font-normal";

export function Guide() {
  return (
    <section className={sec} id={guide.id}>
      <Reveal className={head}>
        <h2 className={headTitle}>{guide.title}</h2>
      </Reveal>
      <Reveal className={reveal}>
        <table className="w-full max-w-guide text-12.5">
          <tbody>
            {guide.rows.map((row) => (
              <tr key={row.term}>
                <th scope="row" className={`${cell} w-label text-11.5 tracking-16 text-sumi-2`}>
                  {row.term}
                </th>
                <td className={cell}>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  );
}
