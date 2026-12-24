"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-canvas">
      <a className="skip-link" href="#main">
        {t(ui.skip, lang)}
      </a>
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="display-latin shrink-0 text-[1.7rem] tracking-[-0.04em] text-ink"
          aria-label="Tong Tawatchai"
        >
          T / T
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative inline-flex min-h-11 items-center text-sm font-medium text-ink transition-colors duration-150 hover:text-accent"
            >
              {t(ui[link.key], lang)}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-accent transition-transform duration-150 group-hover:scale-x-100"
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
                  className={`min-h-[34px] min-w-[42px] rounded-[4px] px-2.5 text-[12.5px] font-bold uppercase transition-all duration-150 active:scale-[0.97] ${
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
          className="border-t border-rule bg-canvas px-5 py-4 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-12 items-center border-b border-rule text-base font-medium"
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
