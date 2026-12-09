import { Fragment } from "react";

// Each word is drawn twice: a dim grey copy underneath, and a bright copy on top whose
// opacity is driven by --p (set by ScrollFill). The bright copy fills in word by word.
export default function HighlightText({
  text,
  start,
  total,
}: {
  text: string;
  start: number; // index of this text's first word within the whole block
  total: number; // total words across the whole block
}) {
  const words = text.split(" ");

  return (
    <>
      {words.map((word, i) => {
        const f = (start + i) / total;
        return (
          <Fragment key={`${i}-${word}`}>
            <span className="relative inline-block">
              <span className="text-dim">{word}</span>
              <span
                aria-hidden
                className="absolute inset-0 text-paper"
                style={{ opacity: `clamp(0, calc((var(--p) - ${f.toFixed(4)}) * 14), 1)` }}
              >
                {word}
              </span>
            </span>{" "}
          </Fragment>
        );
      })}
    </>
  );
}
