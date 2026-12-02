"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { Chevron } from "./icons";
import { langFromPath, lhref, switchPath, type T } from "@/lib/i18n";

const TX: T<{
  services: string;
  serviceMenu: { label: string; key: string; hash: string }[];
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
}> = {
  en: {
    services: "Services",
    serviceMenu: [
      { label: "Websites", key: "L1", hash: "l1" },
      { label: "Booking and custom software", key: "L2", hash: "l2" },
      { label: "Automation and AI", key: "L3", hash: "l3" },
      { label: "Cloud and integrations", key: "F", hash: "f" },
    ],
    main: [
      { label: "Approach", href: "/#approach" },
      { label: "Lab", href: "/lab" },
      { label: "Contact", href: "/contact" },
    ],
    mobile: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Lab", href: "/lab" },
      { label: "Contact", href: "/contact" },
    ],
    cta: "Start a project",
    menu: "Menu",
    openMenu: "Open menu",
    close: "Close",
    closeMenu: "Close menu",
    home: "ElIT Solutions home",
    mainLabel: "Main",
    switchTo: "EL",
    switchLabel: "Ελληνικά",
  },
  el: {
    services: "Υπηρεσίες",
    serviceMenu: [
      { label: "Ιστοσελίδες", key: "L1", hash: "l1" },
      { label: "Κρατήσεις και λογισμικό", key: "L2", hash: "l2" },
      { label: "Αυτοματισμοί και AI", key: "L3", hash: "l3" },
      { label: "Cloud και διασυνδέσεις", key: "F", hash: "f" },
    ],
    main: [
      { label: "Προσέγγιση", href: "/#approach" },
      { label: "Lab", href: "/lab" },
      { label: "Επικοινωνία", href: "/contact" },
    ],
    mobile: [
      { label: "Αρχική", href: "/" },
      { label: "Υπηρεσίες", href: "/services" },
      { label: "Lab", href: "/lab" },
      { label: "Επικοινωνία", href: "/contact" },
    ],
    cta: "Ξεκινήστε ένα έργο",
    menu: "Μενού",
    openMenu: "Άνοιγμα μενού",
    close: "Κλείσιμο",
    closeMenu: "Κλείσιμο μενού",
    home: "ElIT Solutions, αρχική σελίδα",
    mainLabel: "Κύρια πλοήγηση",
    switchTo: "EN",
    switchLabel: "English",
  },
};

/**
 * Nav: logo, centred pill with a Services dropdown, CTA.
 * Adapts to the section underneath it: every section is tagged
 * data-nav="dark" | "light" and we sample the point just under the bar.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      let isLight = false;
      const stack = document.elementsFromPoint(Math.round(window.innerWidth / 2), 40);
      for (const el of stack) {
        if (el.closest("header")) continue;
        const sec = el.closest("[data-nav]");
        if (sec) {
          isLight = sec.getAttribute("data-nav") === "light";
          break;
        }
      }
      setLight(isLight);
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
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const btn = menuBtn.current;
    return () => {
      document.body.style.overflow = prev;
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
  const ctaHref = isHome ? "#contact" : L("/contact");
  const other = lang === "en" ? "el" : "en";

  const t = light
    ? {
        pill: "bg-card",
        link: "text-ink2",
        cta: "bg-midnight text-ice",
        ctaHover: "var(--color-accent)",
        active: "bg-chip text-midnight",
        menuBtn: "bg-card text-midnight",
      }
    : {
        pill: "bg-high",
        link: "text-fg2",
        cta: "bg-accent text-midnight",
        ctaHover: "var(--color-ice)",
        active: "bg-line2 text-ice",
        menuBtn: "bg-high text-ice",
      };

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    const h = L(href);
    return pathname === h || pathname.startsWith(h + "/");
  };

  const langSwitch = (extra: string) => (
    <Link
      href={switchPath(pathname, other)}
      hrefLang={other}
      lang={other}
      aria-label={tx.switchLabel}
      title={tx.switchLabel}
      className={`mono inline-flex min-h-[46px] min-w-[46px] items-center justify-center rounded-lg px-3 text-[13px] tracking-[0.08em] transition-colors duration-300 ${extra}`}
    >
      {tx.switchTo}
    </Link>
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30">
        <div className="flex items-center justify-between gap-4 px-[clamp(16px,3vw,40px)] py-4">
          <Link
            href={home}
            aria-label={tx.home}
            className={`pointer-events-auto flex min-h-11 items-center rounded-lg py-1.5 pr-3.5 pl-2.5 backdrop-blur-[14px] transition-colors duration-300 ${t.pill}`}
          >
            <Logo tone={light ? "onLight" : "onDark"} />
          </Link>

          <nav
            aria-label={tx.mainLabel}
            className={`pointer-events-auto hidden items-center gap-0.5 rounded-full p-[5px] text-[15px] backdrop-blur-[14px] transition-colors duration-300 md:flex lg:absolute lg:top-4 lg:left-1/2 lg:-translate-x-1/2 ${t.pill}`}
          >
            <div className="el-dd">
              <Link
                href={L("/services")}
                aria-haspopup="true"
                className={`el-navlink inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 lg:px-[18px] ${
                  isActive("/services") ? t.active : t.link
                }`}
              >
                {tx.services} <Chevron />
              </Link>
              <div className="el-ddmenu">
                <div className="rounded-xl border border-line bg-panel p-1.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]">
                  {tx.serviceMenu.map((s) => (
                    <Link key={s.key} href={L(`/services#${s.hash}`)}>
                      {s.label}
                      <span className="mono text-[10.5px] text-mute2">{s.key}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {tx.main.map((n) => (
              <Link
                key={n.href}
                href={L(n.href)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`el-navlink rounded-full px-3 py-2.5 lg:px-[18px] ${
                  isActive(n.href) ? t.active : t.link
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2">
            {langSwitch(`backdrop-blur-[14px] ${t.menuBtn}`)}
            <Link
              href={ctaHref}
              style={{ ["--cta-hover" as string]: t.ctaHover }}
              className={`el-cta hidden min-h-[46px] items-center rounded-lg px-5 text-[15px] font-semibold md:inline-flex ${t.cta}`}
            >
              {tx.cta}
            </Link>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={tx.openMenu}
              aria-expanded={menuOpen}
              className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg px-[18px] text-[15px] font-semibold transition-colors duration-300 md:hidden ${t.menuBtn}`}
            >
              {tx.menu}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tx.menu}
          data-lenis-prevent
          className="el-fade fixed inset-0 z-40 flex flex-col gap-6 overflow-y-auto bg-midnight px-5 pt-4 pb-8 text-ice"
        >
          <div className="flex min-h-[62px] items-center justify-between">
            <Link href={home} onClick={() => setMenuOpen(false)} aria-label={tx.home}>
              <Logo showSymbol={false} />
            </Link>
            <button
              ref={closeBtn}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={tx.closeMenu}
              className="min-h-[46px] cursor-pointer rounded-full border border-line2 px-[18px] text-[15px] font-semibold"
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
                  className={`display border-b border-line py-4 text-[56px] leading-none tracking-normal ${
                    on ? "text-accent" : "text-ice"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto flex items-center gap-3">
            <span className="mono text-xs tracking-[0.1em] text-mute">{lang === "en" ? "LANGUAGE" : "ΓΛΩΣΣΑ"}</span>
            {langSwitch("border border-line2 text-ice")}
          </div>
          <Link
            href={ctaHref}
            onClick={() => setMenuOpen(false)}
            className="flex min-h-14 items-center justify-center rounded-lg bg-accent text-base font-semibold text-midnight"
          >
            {tx.cta}
          </Link>
        </div>
      )}
    </>
  );
}
