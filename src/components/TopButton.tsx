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
    const update = () => setShown(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!shown) return null;

  return (
    <a
      href="#top"
      className="fixed right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-30 inline-flex min-h-11 items-center gap-1.5 rounded-[6px] bg-accent px-3.5 text-sm font-semibold text-surface hover:bg-accent-hover sm:right-8"
    >
      <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.8} />
      {t(ui.backToTop, lang)}
    </a>
  );
}
