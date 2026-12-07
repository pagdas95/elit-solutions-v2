import type { ReactNode } from "react";

/**
 * Hero for inner pages, built like the homepage hero: full height, text at the
 * bottom left, the WebGL E on the right (drawn by Sub29). Words rise in once
 * the page has loaded.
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
          <span className="wi" style={{ ["--i" as string]: String(i++) }}>
            {w}
          </span>
        </span>
      </span>
    ));
  return (
    <section
      id="hero"
      data-nav="dark"
      aria-labelledby={id}
      className="ph29 relative z-[2] flex h-[min(100svh,1000px)] min-h-[640px] flex-col justify-end gap-7 px-[clamp(18px,3vw,40px)] pt-[120px] pb-[clamp(28px,4vw,48px)] max-md:pb-[112px]"
    >
      <div className="rv9 relative flex flex-col gap-[clamp(16px,2vw,26px)]">
        <p className="ph-rise m-0 text-[15px] font-medium text-accent">{label}</p>
        <h1
          id={id}
          className="m-0 max-w-[12ch] font-[family-name:var(--font-display)] text-[clamp(50px,7.3vw,138px)] max-[360px]:text-[36px] leading-[0.92] font-bold tracking-[-0.045em] text-ice [text-wrap:balance]"
        >
          {words(title[0])}
          {title[1] && (
            <>
              {" "}
              <span className="text-[#AEB7C7]">{words(title[1])}</span>
            </>
          )}
        </h1>
      </div>
      <div className="ph-rise relative flex flex-wrap items-end justify-between gap-8 [animation-delay:380ms]">
        <p className="m-0 max-w-[520px] text-[clamp(17px,1.4vw,20px)] leading-[1.55] text-[#C7CFDB]">{lead}</p>
        {children}
      </div>
    </section>
  );
}
