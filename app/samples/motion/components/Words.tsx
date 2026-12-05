import { Fragment } from "react";
import type { Word } from "../content/studio";
import { serif } from "../ui";

type Props = { words: Word[]; wrap?: boolean; italicClassName?: string };

export function Words({ words, wrap = false, italicClassName = serif }: Props) {
  return words.map((word, i) => {
    const text = word.italic ? <i className={italicClassName}>{word.text}</i> : word.text;
    return (
      <Fragment key={word.text}>
        {i > 0 && " "}
        {wrap ? (
          <span className="inline-block overflow-hidden align-top">
            <span className="inline-block lift-word motion-reduce:transform-none" data-word>
              {text}
            </span>
          </span>
        ) : (
          text
        )}
      </Fragment>
    );
  });
}
