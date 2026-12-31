"use client";

import { ArrowRight } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { siteMeta, ui } from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t } from "@/lib/types";

const thaiCompounds = /(งานค้าปลีกลักชัวรี|ค้าปลีกลักชัวรี|ลักชัวรี)/g;

function HeroCopy({ text, lang }: { text: string; lang: "en" | "th" }) {
  if (lang !== "th") return text;
  return text.split(thaiCompounds).map((part, index) =>
    part === "งานค้าปลีกลักชัวรี" ||
    part === "ค้าปลีกลักชัวรี" ||
    part === "ลักชัวรี" ? (
      <span key={`${part}-${index}`} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
}

export function Hero() {
  const { lang } = useLanguage();

  // Server and client must render the same motion props, or SSR's opacity:0 sticks.
  // MotionConfig handles reduced motion instead (no movement, fade only).
  const item = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <MotionConfig reducedMotion="user">
      {/* Here, not in the provider: /hr has its own metadata. */}
      <title>{siteMeta.title[lang]}</title>
      <meta name="description" content={siteMeta.description[lang]} />
      <section
        id="top"
        className="relative isolate overflow-hidden border-b border-rule"
      >
        <div className="mx-auto grid w-full max-w-[1280px] items-end lg:min-h-[calc(100svh-6.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="relative z-10 min-w-0 px-5 pb-10 pt-10 sm:px-8 lg:self-center lg:pb-16 lg:pt-8">
            <motion.p
              className="text-sm font-medium tracking-[0.04em] text-accent"
              {...item(0.05)}
            >
              <HeroCopy text={t(ui.eyebrow, lang)} lang={lang} />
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
              className="mt-5 max-w-xl text-base font-medium leading-7 text-ink sm:text-lg sm:leading-8"
              {...item(0.22)}
            >
              <HeroCopy text={t(ui.positioning, lang)} lang={lang} />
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
                className="group inline-flex min-h-11 items-center gap-2 rounded-[6px] bg-accent px-[18px] text-sm font-semibold text-surface transition-all duration-150 hover:bg-accent-hover hover:shadow-[0_6px_16px_rgba(0,122,77,0.18)] active:scale-[0.98]"
              >
                {t(ui.viewWork, lang)}
                <ArrowRight
                  className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </a>
              <Link
                href="/hr"
                className="inline-flex min-h-11 items-center rounded-[6px] border border-accent px-[18px] text-sm font-semibold text-accent transition-all duration-150 hover:bg-accent-soft hover:text-accent-hover active:scale-[0.98]"
              >
                {t(ui.hrSummary, lang)}
              </Link>
              <a
                href="#connect"
                className="inline-flex min-h-12 items-center text-sm font-semibold text-ink underline decoration-rule underline-offset-8 transition-colors hover:text-accent"
              >
                {t(ui.letsConnect, lang)}
              </a>
            </motion.div>
          </div>

          <div className="relative flex w-full sm:h-[min(132vw,640px)] items-end justify-center self-end lg:h-[min(84svh,780px)]">
            <motion.div
              aria-hidden="true"
              className="absolute bottom-[12%] left-1/2 aspect-square w-[min(86vw,470px)] -translate-x-1/2 rounded-full bg-accent lg:bottom-[10%] lg:w-[min(96%,600px,calc(100svh-15.5rem))]"
              animate={{ scale: [1, 1.025, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="relative z-10 flex h-full w-full items-end justify-center"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/images/tong-hero-color-cutout.webp"
                alt={t(ui.portraitAlt, lang)}
                width={1024}
                height={1504}
                priority
                className="h-auto w-full max-w-none object-contain object-bottom sm:h-full sm:w-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
