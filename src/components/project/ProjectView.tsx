"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { lhref, type Lang } from "@/lib/i18n";
import { projectBySlug, projectPath, type ProjectPage } from "./data";
import "./project.css";

const UI = {
  en: { services: "Services", links: "Links", where: "Where it stands", next: "Next project", start: "Start a project like this", scroll: "Scroll to explore", frames: "Screens from the live site" },
  el: { services: "Υπηρεσίες", links: "Σύνδεσμοι", where: "Πού βρίσκεται", next: "Επόμενο έργο", start: "Ξεκινήστε ένα παρόμοιο έργο", scroll: "Κάντε κύλιση", frames: "Οθόνες από τη ζωντανή σελίδα" },
};

/**
 * Project page in the style of Lusion's case pages: intro on the left,
 * full-size screens on a horizontal track that moves as you scroll down.
 * On phones (and with reduced motion) everything simply stacks.
 */
export function ProjectView({ project, lang }: { project: ProjectPage; lang: Lang }) {
  const t = project.text[lang];
  const ui = UI[lang];
  const next = projectBySlug(project.next);
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const tr = track.current;
    if (!w || !tr) return;
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {}
    const wide = () => innerWidth > 900 && innerHeight > 520 && !reduce;
    let raf = 0;
    let x = 0;
    let target = 0;
    const size = () => {
      if (!wide()) {
        w.style.height = "";
        tr.style.transform = "";
        if (intro.current) intro.current.style.cssText = "";
        return;
      }
      const dist = Math.max(0, tr.scrollWidth - innerWidth);
      w.style.height = dist + innerHeight + "px";
    };
    const read = () => {
      if (!wide()) return;
      const r = w.getBoundingClientRect();
      const dist = Math.max(0, tr.scrollWidth - innerWidth);
      target = Math.min(dist, Math.max(0, -r.top));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      raf = 0;
      x += (target - x) * 0.14;
      if (Math.abs(target - x) < 0.3) x = target;
      tr.style.transform = `translate3d(${-x.toFixed(1)}px,0,0)`;
      const iw = intro.current;
      if (iw) {
        // the intro drifts slower than the track and fades out, as on Lusion
        const k = Math.min(1, x / (innerWidth * 0.55));
        iw.style.transform = `translate3d(${(x * 0.55).toFixed(1)}px,0,0)`;
        iw.style.opacity = String(1 - k * 0.85);
      }
      if (x !== target) raf = requestAnimationFrame(tick);
    };
    size();
    read();
    const onResize = () => {
      size();
      read();
    };
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", onResize);
    // play the scroll-through video only while it is on screen
    const vids = Array.from(w.querySelectorAll("video"));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          v.muted = true;
          const off = document.documentElement.getAttribute("data-motion") === "off" || reduce;
          if (e.isIntersecting && !off) v.play().catch(() => {});
          else v.pause();
        }),
      { threshold: 0.3 },
    );
    vids.forEach((v) => io.observe(v));
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const contact = lhref(lang, "/contact");

  return (
    <div className="proj" data-nav="dark" style={{ ["--pbg" as string]: project.bg, ["--pac" as string]: project.accent }}>
      <div ref={wrap} className="proj-wrap">
        <div className="proj-stage">
          <div ref={track} className="proj-track">
            <section ref={intro} className="proj-intro" aria-labelledby="proj-h">
              <p className="proj-kicker">{t.kicker}</p>
              <h1 id="proj-h" className="proj-title">
                {t.title}
              </h1>
              <div className="proj-cols">
                <div className="proj-body">
                  {t.intro.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                  <a className="proj-launch pl" href={project.url} target="_blank" rel="noopener">
                    <span className="proj-dot" aria-hidden="true" />
                    {t.linkLabel}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <div className="proj-meta">
                  <h2>{ui.services}</h2>
                  <ul>
                    {t.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <h2>{ui.links}</h2>
                  <ul>
                    <li>
                      <a className="tl" href={project.url} target="_blank" rel="noopener">
                        {project.host}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <p className="proj-scroll" aria-hidden="true">
                {ui.scroll} →
              </p>
            </section>

            <ul className="proj-frames" aria-label={ui.frames}>
              {t.frames.map((f, i) => (
                <li key={f.src} className="proj-frame">
                  {f.kind === "video" ? (
                    <video src={f.src} poster={f.poster} muted loop playsInline preload="metadata" aria-label={f.alt} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- full-size screens, already compressed
                    <img src={f.src} alt={f.alt} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
                  )}
                </li>
              ))}
            </ul>

            <section className="proj-end" aria-labelledby="proj-end-h">
              <h2 id="proj-end-h" className="proj-endlabel">
                {ui.where}
              </h2>
              <p className="proj-stands">{t.stands}</p>
              <Link href={lhref(lang, projectPath(next.slug))} className="proj-next">
                <span className="proj-endlabel">{ui.next}</span>
                <span className="proj-nexttitle">
                  {next.text[lang].title} <span aria-hidden="true">→</span>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element -- small still of the next project */}
                <img src={next.text[lang].frames[0].kind === "video" ? (next.text[lang].frames[0] as { poster: string }).poster : next.text[lang].frames[0].src} alt="" loading="lazy" />
              </Link>
              <Link href={contact} className="pl bcy proj-cta">
                {ui.start} <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
