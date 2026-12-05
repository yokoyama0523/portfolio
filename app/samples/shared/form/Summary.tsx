import { Fragment } from "react";

export type SummaryRow = { label: string; value: string; step: number };

type Classes = { root?: string; list: string; term: string; detail: string; edit: string };

type Props = {
  rows: SummaryRow[];
  editLabel: string;
  onEdit: (step: number) => void;
  classes?: Classes;
};

export function Summary({ rows, editLabel, onEdit, classes }: Props) {
  return (
    <div className={classes ? classes.root : "sum"}>
      <dl className={classes?.list}>
        {rows.map((row) => (
          <Fragment key={row.label}>
            <dt className={classes?.term}>{row.label}</dt>
            <dd className={classes?.detail}>
              {row.value}
              <button
                type="button"
                className={classes?.edit ?? "edit"}
                onClick={() => onEdit(row.step)}
              >
                {editLabel}
              </button>
            </dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}
