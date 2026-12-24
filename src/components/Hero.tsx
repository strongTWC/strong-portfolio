"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ui } from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t } from "@/lib/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function Hero() {
  const { lang } = useLanguage();
  const reduced = usePrefersReducedMotion();

  const item = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden border-b border-rule"
    >
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[1280px] items-end gap-8 px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:pb-16 lg:pt-8">
        <div className="relative z-10 min-w-0">
          <motion.p
            className="text-sm font-medium tracking-[0.04em] text-accent"
            {...item(0.05)}
          >
            {t(ui.eyebrow, lang)}
          </motion.p>

          <motion.h1
            className="display-latin mt-5 text-[clamp(4.4rem,14vw,9.4rem)] text-ink"
            {...item(0.12)}
          >
            Tong
            <br />
            Tawatchai
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-base font-medium text-ink sm:text-lg"
            {...item(0.22)}
          >
            {t(ui.positioning, lang)}
          </motion.p>

          <motion.div className="mt-5 h-px w-16 bg-accent" {...item(0.28)} />

          <motion.p className="mt-5 text-sm text-muted" {...item(0.32)}>
            {t(ui.location, lang)}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-4"
            {...item(0.4)}
          >
            <a
              href="#work"
              className="inline-flex min-h-12 items-center gap-2 bg-accent px-5 text-sm font-semibold text-surface transition-colors hover:bg-accent-hover"
            >
              {t(ui.viewWork, lang)}
              <ArrowRight className="size-4" strokeWidth={1.6} />
            </a>
            <a
              href="#connect"
              className="inline-flex min-h-12 items-center text-sm font-semibold text-ink underline decoration-rule underline-offset-8 transition-colors hover:text-accent"
            >
              {t(ui.letsConnect, lang)}
            </a>
          </motion.div>
        </div>

        <div className="relative mx-auto flex h-[min(78vw,460px)] w-full max-w-[520px] items-end justify-center lg:h-[620px] lg:max-w-none">
          <motion.div
            aria-hidden="true"
            className="absolute right-[8%] top-[8%] aspect-square w-[72%] rounded-full bg-accent lg:right-[6%] lg:top-[10%] lg:w-[78%]"
            animate={reduced ? undefined : { scale: [1, 1.025, 1] }}
            transition={
              reduced
                ? undefined
                : { duration: 8, repeat: Infinity, ease: "easeInOut" }
            }
          />
          <motion.div
            className="relative z-10 h-full w-[86%]"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/images/tong-portrait-cutout.webp"
              alt={t(ui.portraitAlt, lang)}
              width={854}
              height={1051}
              priority
              className="h-full w-full object-contain object-bottom"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
