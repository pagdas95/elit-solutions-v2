import { Fragment } from "react";

/**
 * Headline split into masked words that slide up in sequence.
 * "|" starts the muted run (hero only), "\n" is a line break.
 */
export function Words({ text }: { text: string }) {
  let i = 0;
  const [main, muted] = text.split("|");
  const run = (s: string) =>
    s.split("\n").map((line, li) => (
      <Fragment key={li}>
        {li > 0 && <br />}
        {line
          .split(" ")
          .filter(Boolean)
          .map((w, wi) => (
            <Fragment key={wi}>
              {wi > 0 && " "}
              <span className="w">
                <span className="wi" style={{ ["--i" as string]: String(i++) }}>
                  {w}
                </span>
              </span>
            </Fragment>
          ))}
      </Fragment>
    ));
  return (
    <>
      {run(main)}
      {muted !== undefined && (
        <>
          {" "}
          <span style={{ color: "#AEB7C7" }}>{run(muted)}</span>
        </>
      )}
    </>
  );
}

/** "Featured work": each word rises out of its own line mask. */
export function LineWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="fwl">
            <span>{w}</span>
          </span>
        </Fragment>
      ))}
    </>
  );
}

/** Manifesto: words light up as you scroll; *word* is highlighted in cyan. */
export function LitWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => {
        const hl = /^\*.*\*[.,]?$/.test(w);
        const clean = w.replace(/\*/g, "");
        return (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="mw" data-hl={hl ? "" : undefined}>
              {clean}
            </span>
          </Fragment>
        );
      })}
    </>
  );
}
