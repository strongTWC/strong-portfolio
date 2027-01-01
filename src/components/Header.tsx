"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t } from "@/lib/types";

const links = [
  { href: "#work", key: "navWork" },
  { href: "#capabilities", key: "navCapabilities" },
  { href: "#experience", key: "navExperience" },
  { href: "#connect", key: "navConnect" },
] as const;

export function Header() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const menuButton = useRef<HTMLButtonElement>(null);
  const current = links.find((link) => link.href === active);
  const currentLabel = current ? t(ui[current.key], lang) : (lang === "th" ? "หน้าแรก" : "Home");

  useEffect(() => {
    const sections = [
      ["top", "#top"],
      ["work", "#work"],
      ["archive", "#work"],
      ["capabilities", "#capabilities"],
      ["experience", "#experience"],
      ["connect", "#connect"],
    ] as const;
    let frame = 0;
    const update = () => {
      frame = 0;
      let next = "#top";
      for (const [id, href] of sections) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 128) next = href;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) next = "#connect";
      setActive(next);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-rule"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a className="skip-link" href="#main">
        {t(ui.skip, lang)}
      </a>
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 min-w-0 flex-col justify-center text-ink"
          aria-label="Tong Tawatchai"
          aria-current={active === "#top" ? "location" : undefined}
        >
          <span className="display-latin text-[1.7rem] tracking-[-0.04em]">T / T</span>
          <span className="mt-1 max-w-[120px] truncate text-xs font-semibold leading-4 text-accent md:hidden" aria-hidden="true">{currentLabel}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
              className={`group relative inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors duration-150 hover:text-accent ${active === link.href ? "text-accent" : "text-ink"}`}
            >
              {t(ui[link.key], lang)}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-2 h-[2px] origin-left rounded-full bg-accent transition-transform duration-150 group-hover:scale-x-100 ${active === link.href ? "scale-x-100" : "scale-x-0"}`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-[6px] border border-rule bg-canvas p-[3px]"
            role="group"
            aria-label={t(ui.language, lang)}
          >
            {(["en", "th"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className={`min-h-11 min-w-11 rounded-[4px] px-2.5 text-[12.5px] font-bold uppercase transition-all duration-150 active:scale-[0.97] ${
                    active
                      ? "bg-accent text-surface"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <button
            ref={menuButton}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[6px] border border-rule transition-all duration-150 hover:border-accent hover:bg-accent-soft hover:text-accent active:scale-[0.98] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
            <span className="sr-only">
              {open ? t(ui.closeMenu, lang) : t(ui.menu, lang)}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="site-header absolute inset-x-0 top-full border-b border-rule px-5 py-3 shadow-md md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? "location" : undefined}
                className={`inline-flex min-h-12 items-center rounded-[6px] px-3 text-base font-medium transition-colors hover:bg-accent-soft hover:text-accent active:bg-accent-soft ${active === link.href ? "bg-accent-soft font-semibold text-accent" : "text-ink"}`}
                onClick={() => setOpen(false)}
              >
                {t(ui[link.key], lang)}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
