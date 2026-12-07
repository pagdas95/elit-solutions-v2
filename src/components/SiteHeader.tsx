"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { langFromPath, lhref, switchPath, type T } from "@/lib/i18n";

const SHOW_PRICING = process.env.NEXT_PUBLIC_SHOW_PRICING === "true";

const TX: T<{
  main: { label: string; href: string }[];
  mobile: { label: string; href: string }[];
  cta: string;
  menu: string;
  openMenu: string;
  close: string;
  closeMenu: string;
  home: string;
  mainLabel: string;
  switchTo: string;
  switchLabel: string;
  motionOn: string;
  motionOff: string;
  motionLabel: string;
  language: string;
  back: string;
}> = {
  en: {
    main: [
      { label: "Services", href: "/services" },
      { label: "Work", href: "/work" },
      { label: "How it works", href: "/#demo" },
      ...(SHOW_PRICING ? [{ label: "Pricing", href: "/#price" }] : [{ label: "Contact", href: "/contact" }]),
    ],
    mobile: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Work", href: "/work" },
      { label: "Contact", href: "/contact" },
    ],
    cta: "Book a call",
    menu: "Menu",
    openMenu: "Open menu",
    close: "Close",
    closeMenu: "Close menu",
    home: "ElIT Solutions, home",
    mainLabel: "Main",
    switchTo: "ΕΛ",
    switchLabel: "Ελληνικά",
    motionOn: "Motion on",
    motionOff: "Motion off",
    motionLabel: "Turn page motion on or off",
    language: "Language",
    back: "Back",
  },
  el: {
    main: [
      { label: "Υπηρεσίες", href: "/services" },
      { label: "Έργα", href: "/work" },
      { label: "Πώς λειτουργεί", href: "/#demo" },
      ...(SHOW_PRICING ? [{ label: "Τιμές", href: "/#price" }] : [{ label: "Επικοινωνία", href: "/contact" }]),
    ],
    mobile: [
      { label: "Αρχική", href: "/" },
      { label: "Υπηρεσίες", href: "/services" },
      { label: "Έργα", href: "/work" },
      { label: "Επικοινωνία", href: "/contact" },
    ],
    cta: "Κλείστε κλήση",
    menu: "Μενού",
    openMenu: "Άνοιγμα μενού",
    close: "Κλείσιμο",
    closeMenu: "Κλείσιμο μενού",
    home: "ElIT Solutions, αρχική σελίδα",
    mainLabel: "Κύρια πλοήγηση",
    switchTo: "EN",
    switchLabel: "English",
    motionOn: "Κίνηση ενεργή",
    motionOff: "Κίνηση ανενεργή",
    motionLabel: "Ενεργοποίηση ή απενεργοποίηση κίνησης",
    language: "Γλώσσα",
    back: "Πίσω",
  },
};

export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 1.32)} viewBox="-2 -2 104 136" aria-hidden="true" style={{ flex: "none" }}>
      <polygon fill="#38E8FF" points="0,38 63.5,0 100,21 72.5,37 63,31.5 0,68" />
      <polygon fill="#3B82F6" points="0.5,83 65,45.5 93.5,61.75 13,109 0.5,101.75" />
      <polygon fill="#8B5CF6" points="15,110.5 41.75,95 49.25,99.5 71.75,86.25 100,103 50.5,131.75" />
    </svg>
  );
}

/**
 * v29 header: logo, centred pill nav, motion switch, language, "Book a call".
 * Frosted once you scroll. Turns light over sections tagged data-nav="light".
 */
export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [motion, setMotion] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Motion switch: remembered for the session, applied as html[data-motion]
  useEffect(() => {
    let off = false;
    try {
      off = sessionStorage.getItem("elit-motion") === "off";
    } catch {}
    if (!off) return;
    document.documentElement.setAttribute("data-motion", "off");
    const id = requestAnimationFrame(() => setMotion(false));
    return () => cancelAnimationFrame(id);
  }, []);
  const toggleMotion = () => {
    const next = !motion;
    setMotion(next);
    if (next) document.documentElement.removeAttribute("data-motion");
    else document.documentElement.setAttribute("data-motion", "off");
    try {
      sessionStorage.setItem("elit-motion", next ? "on" : "off");
    } catch {}
    window.dispatchEvent(new Event("elit:motion"));
  };

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      let isLight = false;
      const stack = document.elementsFromPoint(60, 50);
      for (const el of stack) {
        if (el.closest("header")) continue;
        const sec = el.closest("[data-nav]");
        if (sec) {
          isLight = sec.getAttribute("data-nav") === "light";
          break;
        }
      }
      setLight(isLight);
      setScrolled(window.scrollY > 40);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  // Mobile menu: lock scroll, close on Escape, manage focus.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("elit:lock"));
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const btn = menuBtn.current;
    return () => {
      document.body.style.overflow = prev;
      window.dispatchEvent(new Event("elit:unlock"));
      window.removeEventListener("keydown", onKey);
      btn?.focus();
    };
  }, [menuOpen]);

  // Close the menu on route change (derived during render, no effect needed)
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  const lang = langFromPath(pathname);
  const tx = TX[lang];
  const L = (p: string) => lhref(lang, p);
  const home = L("/");
  const isHome = pathname === home;
  const isProject = /\/work\/[^/]+$/.test(pathname);
  const ctaHref = isHome ? "#contact" : L("/contact");
  const other = lang === "en" ? "el" : "en";
  const link = (href: string) => (isHome && href.startsWith("/#") ? href.slice(1) : L(href));
  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    const h = L(href);
    return pathname === h || pathname.startsWith(h + "/");
  };

  const ink = light ? "#0B0E15" : "#F2F5FA";
  const pillBg = light ? "rgba(255,255,255,0.75)" : "rgba(10,14,24,0.55)";
  const pillBorder = light ? "#D3D7E0" : "rgba(148,163,184,0.16)";
  const pill = {
    background: pillBg,
    border: `1px solid ${pillBorder}`,
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
  } as const;

  return (
    <>
      <header
        className="hdr29 fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 px-[clamp(18px,3vw,40px)] py-5"
        data-scrolled={scrolled ? "" : undefined}
        data-light={light ? "" : undefined}
      >
        <Link
          href={home}
          aria-label={tx.home}
          className="flex min-h-11 items-center gap-2.5 text-[17px] font-semibold tracking-[-0.014em] whitespace-nowrap no-underline"
          style={{ color: ink }}
        >
          <LogoMark />
          <span className={isProject ? "max-[380px]:hidden" : undefined}>ElIT Solutions</span>
        </Link>

        {isProject ? (
          <button
            type="button"
            onClick={() => {
              const fromSite = document.referrer.startsWith(location.origin);
              if (fromSite && history.length > 1) router.back();
              else router.push(L("/work"));
            }}
            aria-label={tx.back}
            className="pl inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2F5FA] px-3 text-[15px] font-semibold text-[#04060C] md:absolute md:left-1/2 md:-translate-x-1/2 md:px-5"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            <span className="max-md:sr-only">{tx.back}</span>
          </button>
        ) : (
        <nav aria-label={tx.mainLabel} className="nav29 flex gap-1 rounded-full p-[5px]" style={pill}>
          {tx.main.map((n) => (
            <Link
              key={n.href}
              href={link(n.href)}
              aria-current={isActive(n.href) ? "page" : undefined}
              className="pl rounded-full px-4 py-2 text-[15px] no-underline"
              style={{ color: ink }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={!motion}
            aria-label={tx.motionLabel}
            className="nav29 pl bd1 cursor-pointer rounded-full px-3.5 py-2.5 text-[13px]"
            style={{ ...pill, color: light ? "#555C69" : "#AEB7C7" }}
          >
            {motion ? tx.motionOn : tx.motionOff}
          </button>
          <Link
            href={switchPath(pathname, other)}
            hrefLang={other}
            lang={other}
            aria-label={tx.switchLabel}
            title={tx.switchLabel}
            className="pl bd1 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-[13px] font-medium no-underline"
            style={{ ...pill, color: ink }}
          >
            {tx.switchTo}
          </Link>
          <Link
            href={ctaHref}
            className="mag pl hidden min-h-11 items-center gap-2 rounded-full px-5 text-[15px] font-semibold whitespace-nowrap no-underline md:inline-flex"
            style={{ background: light ? "#0B0E15" : "#F2F5FA", color: light ? "#F2F5FA" : "#04060C" }}
          >
            {tx.cta}
            <svg className="el-arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={tx.openMenu}
            aria-expanded={menuOpen}
            className="pl inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full px-[18px] text-[15px] font-semibold md:hidden"
            style={{ ...pill, color: ink }}
          >
            {tx.menu}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tx.menu}
          data-lenis-prevent
          className="el-fade fixed inset-0 z-[60] flex flex-col gap-6 overflow-y-auto bg-midnight px-5 pt-4 pb-8 text-ice"
        >
          <div className="flex min-h-[62px] items-center justify-between">
            <Link href={home} onClick={() => setMenuOpen(false)} aria-label={tx.home} className="flex items-center gap-2.5 text-[17px] font-semibold">
              <LogoMark />
              ElIT Solutions
            </Link>
            <button
              ref={closeBtn}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={tx.closeMenu}
              className="pl bd1 min-h-11 cursor-pointer rounded-full border border-line2 px-[18px] text-[15px] font-semibold"
            >
              {tx.close}
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-col border-t border-line">
            {tx.mobile.map((n) => {
              const on = n.href === "/" ? isHome : isActive(n.href);
              return (
                <Link
                  key={n.href}
                  href={L(n.href)}
                  onClick={() => setMenuOpen(false)}
                  aria-current={on ? "page" : undefined}
                  className={`display border-b border-line py-4 text-[44px] leading-none ${on ? "text-accent" : "text-ice"}`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto flex items-center gap-3">
            <span className="text-[13px] text-mute">{tx.language}</span>
            <Link
              href={switchPath(pathname, other)}
              hrefLang={other}
              lang={other}
              className="pl bd1 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line2 px-3 text-[13px]"
            >
              {tx.switchTo}
            </Link>
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={!motion}
              className="pl bd1 min-h-11 cursor-pointer rounded-full border border-line2 px-3.5 text-[13px] text-mute"
            >
              {motion ? tx.motionOn : tx.motionOff}
            </button>
          </div>
          <Link
            href={ctaHref}
            onClick={() => setMenuOpen(false)}
            className="pl bcy flex min-h-14 items-center justify-center rounded-full bg-accent text-base font-semibold text-midnight"
          >
            {tx.cta}
          </Link>
        </div>
      )}
    </>
  );
}
