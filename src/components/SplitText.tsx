import { Fragment } from "react";

/**
 * Word splitter. Each word lives in an overflow-hidden "mask" so it can slide up.
 * Use *asterisks* around words to render them as gold italic emphasis:
 *   <Words text="A city *conquered the world*" />
 */
export function Words({ text, className = "" }: { text: string; className?: string }) {
  const raw = text.split(" ");
  let em = false;
  const tokens = raw.map((token) => {
    let w = token;
    if (w.startsWith("*")) {
      em = true;
      w = w.slice(1);
    }
    const isEm = em;
    if (w.endsWith("*")) {
      em = false;
      w = w.slice(0, -1);
    }
    return { w, isEm };
  });

  return (
    <>
      {tokens.map(({ w, isEm }, i) => (
        <Fragment key={i}>
          <span className={`mask ${className}`}>
            <span
              className={`w-in inline-block will-change-transform ${
                isEm ? "font-serif font-light italic text-gold normal-case tracking-normal" : ""
              }`}
            >
              {w}
            </span>
          </span>
          {i < tokens.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

export function Chars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className={`mask ${className}`}>
          <span className="c-in inline-block will-change-transform">{c === " " ? "\u00A0" : c}</span>
        </span>
      ))}
    </>
  );
}
