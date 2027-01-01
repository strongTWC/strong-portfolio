"use client";

import Image from "next/image";
import { ChevronDown, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  courses,
  education,
  experience,
  languages,
  openRoles,
  quote,
  ui,
} from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t, type Lang } from "@/lib/types";
import { Reveal } from "./Reveal";

export function Experience() {
  const { lang } = useLanguage();

  return (
    <section
      id="experience"
      className="border-b border-rule"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 pt-24 sm:px-8">
        <Reveal>
          <h2
            id="experience-title"
            className="display text-[clamp(2.6rem,5vw,4.2rem)]"
          >
            {t(ui.experienceTitle, lang)}
          </h2>
        </Reveal>

        <div className="mt-8 grid items-stretch gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
          <div className="min-w-0 pb-16">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-x-12 lg:gap-y-10">
          <div className="relative isolate lg:contents" data-experience-story>
            <div className="experience-portrait-fade pointer-events-none absolute inset-0 z-0 overflow-y-clip lg:hidden">
              <div className="sticky top-[4.75rem] h-0" data-experience-sticky-portrait>
                <div className="absolute inset-x-0 top-0 flex h-[min(60svh,460px)] items-end justify-center">
                  <Image
                    src="/images/tong-fullbody-color-cutout.webp"
                    alt={t(ui.fullbodyAlt, lang)}
                    width={424}
                    height={1429}
                    className="h-full w-auto object-contain object-bottom"
                  />
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="h-[min(60svh,460px)] lg:hidden" />
            <div className="relative z-10 mt-5 grid gap-4 lg:contents lg:mt-0">
          <Reveal className="relative rounded-[10px] border border-white/70 bg-surface/70 p-4 shadow-[0_8px_24px_rgba(20,20,20,0.07)] backdrop-blur-[2px] lg:row-span-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
            <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
              {t(ui.formerExperience, lang)}
            </p>
            <div className="mt-4 border-t border-rule pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-xl font-semibold">
                  {experience.company}
                  <span className="text-muted"> | {t(experience.place, lang)}</span>
                </h3>
                <p className="tabular text-sm text-muted">{t(experience.dates, lang)}</p>
              </div>
              <p className="mt-3 text-base font-medium leading-6 text-ink sm:text-sm">
                {t(experience.role, lang)}
              </p>
              <ul className="mt-5 space-y-3">
                {experience.highlights.map((item) => (
                  <li
                    key={item.en}
                    className="border-t border-rule pt-3 text-base leading-6 text-ink sm:text-sm sm:leading-7 lg:text-muted"
                  >
                    {t(item, lang)}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
            <Reveal className="relative rounded-[10px] border border-white/70 bg-surface/70 p-4 shadow-[0_8px_24px_rgba(20,20,20,0.07)] backdrop-blur-[2px] lg:col-start-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
              <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
                {t(ui.education, lang)}
              </p>
              <div className="mt-4 border-t border-rule pt-5">
                <h3 className="text-lg font-semibold">{education.school}</h3>
                <p className="mt-2 text-base leading-6 text-ink sm:text-sm sm:leading-7 lg:text-muted">
                  {t(education.detail, lang)}
                </p>
              </div>
            </Reveal>
            </div>
          </div>
          <Reveal delay={0.05} className="lg:col-start-2">
            <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
              {t(ui.development, lang)}
            </p>
            <CourseList lang={lang} />
          </Reveal>
        </div>

        <Reveal className="mt-12 grid gap-8 border-t border-rule pt-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
              {t(ui.languages, lang)}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {languages.map((item) => (
                <li key={item.en} className="chip">
                  {t(item, lang)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
              {t(ui.openTo, lang)}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {openRoles.map((role) => (
                <li key={role} className="chip">
                  {role}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">{t(ui.workSetup, lang)}</p>
          </div>
        </Reveal>

        <Reveal className="mt-12 rounded-[6px] border border-rule bg-surface p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
            {t(ui.quoteLabel, lang)}
          </p>
          <blockquote className="mt-4">
            <p className="max-w-3xl text-xl font-medium leading-8 text-ink sm:text-2xl sm:leading-9">
              “{t(quote.text, lang)}”
            </p>
            <footer className="mt-4 text-sm font-semibold text-accent">
              — {t(quote.attribution, lang)}
            </footer>
          </blockquote>
        </Reveal>
          </div>

          <div className="relative hidden lg:block">
            <div className="sticky top-[4.75rem] flex h-[calc(100svh-4.75rem)] items-end justify-center">
              <Image
                src="/images/tong-fullbody-color-cutout.webp"
                alt={t(ui.fullbodyAlt, lang)}
                width={424}
                height={1429}
                className="h-[min(78svh,740px)] w-auto max-h-full object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const courseApplications: Record<string, { en: string; th: string }> = {
  "The L&D Academy": {
    en: "Application: structure needs analysis, learning objectives and evaluation for retail training, rather than starting with the training material.",
    th: "\u0e01\u0e32\u0e23\u0e19\u0e33\u0e44\u0e1b\u0e43\u0e0a\u0e49: \u0e27\u0e32\u0e07\u0e41\u0e1c\u0e19\u0e08\u0e32\u0e01\u0e04\u0e27\u0e32\u0e21\u0e15\u0e49\u0e2d\u0e07\u0e01\u0e32\u0e23\u0e1d\u0e36\u0e01\u0e2d\u0e1a\u0e23\u0e21 \u0e27\u0e31\u0e15\u0e16\u0e38\u0e1b\u0e23\u0e30\u0e2a\u0e07\u0e04\u0e4c \u0e41\u0e25\u0e30\u0e01\u0e32\u0e23\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19\u0e1c\u0e25 \u0e01\u0e48\u0e2d\u0e19\u0e1c\u0e25\u0e34\u0e15\u0e2a\u0e37\u0e48\u0e2d\u0e01\u0e32\u0e23\u0e2a\u0e2d\u0e19",
  },
  "ITU Academy": {
    en: "Application: design a digital learning journey with short learning activities, practice and knowledge checks for frontline teams.",
    th: "\u0e01\u0e32\u0e23\u0e19\u0e33\u0e44\u0e1b\u0e43\u0e0a\u0e49: \u0e2d\u0e2d\u0e01\u0e41\u0e1a\u0e1a\u0e40\u0e2a\u0e49\u0e19\u0e17\u0e32\u0e07\u0e01\u0e32\u0e23\u0e40\u0e23\u0e35\u0e22\u0e19\u0e23\u0e39\u0e49\u0e14\u0e34\u0e08\u0e34\u0e17\u0e31\u0e25 \u0e14\u0e49\u0e27\u0e22\u0e01\u0e34\u0e08\u0e01\u0e23\u0e23\u0e21\u0e2a\u0e31\u0e49\u0e19 \u0e01\u0e32\u0e23\u0e1d\u0e36\u0e01\u0e1b\u0e0f\u0e34\u0e1a\u0e31\u0e15\u0e34 \u0e41\u0e25\u0e30\u0e01\u0e32\u0e23\u0e17\u0e14\u0e2a\u0e2d\u0e1a\u0e04\u0e27\u0e32\u0e21\u0e23\u0e39\u0e49\u0e2a\u0e33\u0e2b\u0e23\u0e31\u0e1a\u0e17\u0e35\u0e21\u0e2b\u0e19\u0e49\u0e32\u0e23\u0e49\u0e32\u0e19",
  },
  "People Development Center": {
    en: "Application: use clear expectations, feedback and follow-up conversations to support floor coaching and team performance.",
    th: "\u0e01\u0e32\u0e23\u0e19\u0e33\u0e44\u0e1b\u0e43\u0e0a\u0e49: \u0e01\u0e33\u0e2b\u0e19\u0e14\u0e04\u0e27\u0e32\u0e21\u0e04\u0e32\u0e14\u0e2b\u0e27\u0e31\u0e07\u0e17\u0e35\u0e48\u0e0a\u0e31\u0e14\u0e40\u0e08\u0e19 \u0e43\u0e2b\u0e49\u0e02\u0e49\u0e2d\u0e40\u0e2a\u0e19\u0e2d\u0e41\u0e19\u0e30 \u0e41\u0e25\u0e30\u0e15\u0e34\u0e14\u0e15\u0e32\u0e21\u0e1c\u0e25\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e2a\u0e19\u0e31\u0e1a\u0e2a\u0e19\u0e38\u0e19\u0e01\u0e32\u0e23\u0e42\u0e04\u0e49\u0e0a\u0e41\u0e25\u0e30\u0e1c\u0e25\u0e07\u0e32\u0e19\u0e02\u0e2d\u0e07\u0e17\u0e35\u0e21",
  },
};

function CourseList({ lang }: { lang: Lang }) {
  const [active, setActive] = useState<{ course: (typeof courses)[number]; anchor: HTMLButtonElement } | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!active) return;
    const { anchor } = active;
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!anchor.contains(target) && !panelRef.current?.contains(target)) setActive(null);
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActive(null); anchor.focus(); }
    };
    const scroll = (event: Event) => {
      if (event.target instanceof Node && panelRef.current?.contains(event.target)) return;
      setActive(null);
    };
    const resize = () => setActive(null);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll, true);
    window.addEventListener("resize", resize);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll, true);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  const panel = active && typeof document !== "undefined" ? (() => {
    const { course, anchor } = active;
    const rect = anchor.getBoundingClientRect();
    const width = Math.min(344, document.documentElement.clientWidth - 24);
    const left = Math.max(12, Math.min(rect.left, document.documentElement.clientWidth - width - 12));
    const below = window.innerHeight - rect.bottom - 20;
    const above = rect.top - 88;
    const useAbove = below < 230 && above > below;
    return createPortal(
      <div id={id} ref={panelRef} role="dialog" aria-label={t(course.title, lang)}
        className="popover-glass fixed z-[70] overflow-y-auto rounded-[6px] border border-rule border-t-[3px] border-t-accent p-4 text-ink shadow-[0_12px_32px_rgba(20,20,20,0.15)]"
        style={{ width, left, ...(useAbove ? { bottom: window.innerHeight - rect.top + 8 } : { top: rect.bottom + 8 }), maxHeight: Math.max(100, Math.min(340, useAbove ? above : below)) }}>
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-xs font-semibold text-accent">{course.org}</p><p className="mt-1 text-base font-bold">{t(course.title, lang)}</p></div>
          <button ref={closeRef} type="button" className="inline-flex size-11 shrink-0 items-center justify-center rounded-[6px] border border-rule hover:border-accent hover:text-accent" aria-label={t(ui.close, lang)} onClick={() => { setActive(null); anchor.focus(); }}><X aria-hidden="true" className="size-4" /></button>
        </div>
        <p className="mt-2 text-xs text-muted">{t(course.meta, lang)}</p>
        <p className="mt-3 border-t border-rule pt-3 text-base leading-6 text-ink sm:text-sm">{t(courseApplications[course.org], lang)}</p>
      </div>, document.body,
    );
  })() : null;

  return (
    <>
      <ul className="mt-4 grid gap-3 lg:block">
        {courses.map((course) => {
          const opened = active?.course.org === course.org;
          return (
            <li key={course.org} className="rounded-[12px] border border-white/80 bg-surface/80 shadow-[0_4px_16px_rgba(20,20,20,0.045)] lg:rounded-none lg:border-0 lg:border-t lg:border-rule lg:bg-transparent lg:shadow-none">
              <button type="button" aria-haspopup="dialog" aria-expanded={opened} aria-controls={opened ? id : undefined}
                onClick={(event) => { const anchor = event.currentTarget; setActive(opened ? null : { course, anchor }); }}
                className={`group flex w-full items-center justify-between gap-3 rounded-[12px] px-4 py-4 text-left transition-colors lg:rounded-[6px] lg:px-0 hover:bg-accent-soft focus-visible:bg-accent-soft ${opened ? "bg-accent-soft" : ""}`}>
                <span className="min-w-0">
                  <span className="block text-base font-semibold leading-6 text-ink sm:text-sm">{course.org}</span>
                  <span className="mt-1 block text-base leading-6 text-ink sm:text-sm">{t(course.title, lang)}</span>
                  <span className="mt-1 block text-sm text-muted">{t(course.meta, lang)}</span>
                </span>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-rule bg-canvas/60 text-accent group-hover:border-accent lg:rounded-[6px] lg:bg-transparent"><ChevronDown aria-hidden="true" className={`size-4 transition-transform ${opened ? "rotate-180" : ""}`} /></span>
              </button>
            </li>
          );
        })}
      </ul>
      {panel}
    </>
  );
}
