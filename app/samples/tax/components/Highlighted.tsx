import { Fragment } from "react";
import type { TextPart } from "../content/home";

type Props = { parts: TextPart[]; mark?: boolean };

export function Highlighted({ parts, mark = false }: Props) {
  return parts.map((part) => (
    <Fragment key={part.text}>
      {part.strong ? (
        mark ? (
          <mark className="bg-transparent font-bold text-blue">{part.text}</mark>
        ) : (
          <b className="font-bold text-blue">{part.text}</b>
        )
      ) : (
        part.text
      )}
    </Fragment>
  ));
}
