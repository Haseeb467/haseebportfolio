import { Fragment } from "react";
export function Words({ children, scroll = false }: { children: string; scroll?: boolean }) {
  const words = children.trim().split(/\s+/);
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 ? " " : null}
      {scroll ? (
        <span
          aria-hidden="true"
          className={i >= words.length - 5 ? "scroll-word muted-word" : "scroll-word"}
        >
          {word}
        </span>
      ) : (
        <span aria-hidden="true" className="word-mask" style={{ "--i": i } as React.CSSProperties}>
          <span>{word}</span>
        </span>
      )}
    </Fragment>
  ));
}
