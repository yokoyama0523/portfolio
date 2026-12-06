import { Fragment } from "react";
import type { Word } from "../content/studio";
import { cx } from "../lib/cx";

type Props = { words: Word[]; wrap?: boolean; tight?: boolean };

export function Words({ words, wrap = false, tight = false }: Props) {
  return words.map((word, i) => {
    const text = word.italic ? (
      <i className={cx("font-serif font-normal italic", tight && "tracking-none")}>{word.text}</i>
    ) : (
      word.text
    );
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
