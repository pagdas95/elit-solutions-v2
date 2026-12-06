"use client";

import { useEffect, type RefObject } from "react";
import { motionOn } from "./engine";

/**
 * Lusion-style motion for a Featured work grid outside the homepage:
 * words rise in, tiles tilt back and flatten as they scroll in, scroll speed
 * adds a little tilt, and tile videos play only while on screen.
 */
export function useFeaturedWork(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    const fw = el?.querySelector<HTMLElement>(".fw");
    if (!el || !fw) return;
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {}
    const still = () => reduce || !motionOn();
    if (!reduce) {
      el.setAttribute("data-js", "1");
      fw.setAttribute("data-scrub", "");
    }
    const items = Array.from(fw.querySelectorAll<HTMLElement>(".fwi"));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          if (en.isIntersecting) {
            en.target.setAttribute("data-in", "1");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(fw);
    items.forEach((it) => io.observe(it));

    let lastY = scrollY;
    let skew = 0;
    let visible = false;
    let raf = 0;
    const loop = () => {
      raf = 0;
      if (!visible) return;
      const v = scrollY - lastY;
      lastY = scrollY;
      skew += ((still() ? 0 : Math.max(-9, Math.min(9, v * 0.22))) - skew) * 0.12;
      const vh = innerHeight;
      items.forEach((it, i) => {
        const m = it.querySelector<HTMLElement>(".fwm");
        const p = it.querySelector<HTMLElement>(".fwp");
        const r = it.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        if (still()) {
          if (m) m.style.transform = "";
          if (p) p.style.transform = "";
          return;
        }
        const q = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.62)));
        const e = 1 - Math.pow(1 - q, 3);
        const rx = (1 - e) * 20 + skew * (i % 2 ? 0.8 : 1);
        if (m) m.style.transform = `perspective(1500px) rotateX(${rx.toFixed(2)}deg) translate3d(0,${((1 - e) * 80).toFixed(1)}px,0) scale(${(0.88 + 0.12 * e).toFixed(4)})`;
        if (p) p.style.transform = `translate3d(0,${(((r.top + r.height / 2) / vh - 0.5) * -40).toFixed(1)}px,0)`;
      });
      raf = requestAnimationFrame(loop);
    };
    const vio = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    vio.observe(fw);

    const vids = Array.from(fw.querySelectorAll<HTMLVideoElement>("video"));
    const seen = new Map<Element, boolean>();
    const sync = () =>
      vids.forEach((v) => {
        v.muted = true;
        if (!still() && seen.get(v)) v.play().catch(() => {});
        else v.pause();
      });
    const pio = new IntersectionObserver(
      (es) => {
        es.forEach((en) => seen.set(en.target, en.isIntersecting));
        sync();
      },
      { threshold: 0.25 },
    );
    vids.forEach((v) => pio.observe(v));
    window.addEventListener("elit:motion", sync);
    return () => {
      io.disconnect();
      vio.disconnect();
      pio.disconnect();
      window.removeEventListener("elit:motion", sync);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [root]);
}
