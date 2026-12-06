import { reportsPage } from "../../content/office/reports";
import { useQueryState } from "../useQueryState";

const [, standard] = reportsPage.ranges;

export function useRange() {
  const [value, setValue] = useQueryState("range");
  const range = reportsPage.ranges.find((item) => item.id === value) ?? standard;
  return {
    days: range.days,
    id: range.id,
    set: (id: string) => setValue(id === standard.id ? "" : id),
  };
}
