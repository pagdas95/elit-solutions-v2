import type { ReactNode } from "react";

/**
 * Hero for inner pages in the v29 style: a small cyan label, a big Manrope
 * headline with a muted second line, a short lead and optional actions.
 * Words rise in once on load (CSS only, off with reduced motion).
 */
export function PageHero({
  label,
  title,
  lead,
  children,
  id = "page-h",
}: {
  label: string;
  title: [string, string?];
  lead: string;
  children?: ReactNode;
  id?: string;
}) {
  let i = 0;
  const words = (s: string) =>
    s.split(" ").map((w, k) => (
      <span key={k}>
        {k > 0 && " "}
        <span className="w">
          <span className="wi ph-wi" style={{ ["--i" as string]: String(i++) }}>
            {w}
          </span>
        </span>
      </span>
    ));
  return (
    <section
      data-nav="dark"
      aria-labelledby={id}
      className="ph29 relative z-[2] flex min-h-[min(88svh,900px)] flex-col justify-end gap-7 px-[clamp(18px,3vw,40px)] pt-[140px] pb-[clamp(48px,6vw,88px)]"
    >
      <p className="ph-rise m-0 text-[15px] font-medium text-accent">{label}</p>
      <h1
        id={id}
        className="m-0 max-w-[16ch] font-[family-name:var(--font-display)] text-[clamp(50px,7.3vw,138px)] leading-[0.95] font-bold tracking-[-0.045em] text-ice [text-wrap:balance]"
      >
        {words(title[0])}
        {title[1] && (
          <>
            {" "}
            <span className="text-[#AEB7C7]">{words(title[1])}</span>
          </>
        )}
      </h1>
      <div className="ph-rise flex flex-wrap items-end justify-between gap-8 [animation-delay:380ms]">
        <p className="m-0 max-w-[560px] text-[clamp(17px,1.35vw,20px)] leading-[1.55] text-[#C7CFDB]">{lead}</p>
        {children}
      </div>
    </section>
  );
}
