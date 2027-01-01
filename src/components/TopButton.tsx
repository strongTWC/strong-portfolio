"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { ui } from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t } from "@/lib/types";

export function TopButton() {
  const { lang } = useLanguage();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => {
      const footer = document.getElementById("connect");
      const awayFromFooter = !footer || footer.getBoundingClientRect().top > window.innerHeight - 40;
      setShown(window.scrollY > window.innerHeight && awayFromFooter);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!shown) return null;

  return (
    <a
      href="#top"
      aria-label={t(ui.backToTop, lang)}
      title={t(ui.backToTop, lang)}
      className="btn btn-primary fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30 size-12 rounded-full p-0 shadow-[0_6px_18px_rgba(0,122,77,0.22)] sm:right-8 sm:w-auto sm:rounded-[6px] sm:px-5"
    >
      <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.8} />
      <span className="hidden sm:inline">{t(ui.backToTop, lang)}</span>
    </a>
  );
}
