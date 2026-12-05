import { cx } from "~/samples/shared/cx";
import { useHours } from "../admin/hours";
import { hours } from "../content/clinic";

type Props = { caption?: string; className?: string; headClassName?: string };

export function HoursTable({ caption, className = "text-14", headClassName }: Props) {
  const { rows } = useHours();
  return (
    <table
      className={cx("w-full border-collapse text-center leading-relaxed tabular-nums", className)}
    >
      {caption && (
        <caption className="mb-2.5 text-left font-min text-16 font-semibold leading-normal tracking-14 normal-nums">
          {caption}
        </caption>
      )}
      <thead>
        <tr>
          <td className="p-px" />
          {hours.days.map((day) => (
            <th key={day} scope="col" className={cx("pb-2.5 font-medium", headClassName)}>
              {day}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.part} className="border-t border-line last:border-b">
            <th scope="row" className="py-3.5 pr-2 text-left font-normal whitespace-nowrap">
              {row.time}
            </th>
            {row.marks.map((mark, i) => (
              <td key={hours.days[i]} className={cx("p-px", mark === "closed" && "text-ink-2")}>
                <span aria-hidden="true">{hours.symbols[mark]}</span>
                <span className="sr-only">{hours.labels[mark]}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function HoursNotes() {
  const { notes } = useHours();
  return (
    <ul className="mt-3.5 text-13 leading-body text-ink-2">
      {notes.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  );
}
