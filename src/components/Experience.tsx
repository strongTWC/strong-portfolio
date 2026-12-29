"use client";

import Image from "next/image";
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
import { t } from "@/lib/types";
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

        <div className="mt-8 flex justify-center lg:hidden">
          <Image
            src="/images/tong-fullbody-color-cutout.webp"
            alt={t(ui.fullbodyAlt, lang)}
            width={424}
            height={1429}
            className="h-[min(58vh,440px)] w-auto object-contain object-bottom"
          />
        </div>

        <div className="mt-10 grid items-stretch gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
          <div className="min-w-0 pb-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <Reveal>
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
              <p className="mt-3 text-sm font-medium text-ink">
                {t(experience.role, lang)}
              </p>
              <ul className="mt-5 space-y-3">
                {experience.highlights.map((item) => (
                  <li
                    key={item.en}
                    className="border-t border-rule pt-3 text-sm leading-7 text-muted"
                  >
                    {t(item, lang)}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="space-y-10">
            <Reveal>
              <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
                {t(ui.education, lang)}
              </p>
              <div className="mt-4 border-t border-rule pt-5">
                <h3 className="text-lg font-semibold">{education.school}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {t(education.detail, lang)}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
                {t(ui.development, lang)}
              </p>
              <ul className="mt-4">
                {courses.map((course) => (
                  <li key={course.org} className="border-t border-rule py-4">
                    <p className="text-sm font-semibold text-ink">{course.org}</p>
                    <p className="mt-1 text-sm text-ink">{t(course.title, lang)}</p>
                    <p className="mt-1 text-sm text-muted">{t(course.meta, lang)}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-12 grid gap-8 border-t border-rule pt-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase eyebrow tracking-[0.16em] text-muted">
              {t(ui.languages, lang)}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {languages.map((item) => (
                <li key={item.en} className="rounded-[4px] border border-rule px-3 py-2 text-sm">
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
                <li key={role} className="rounded-[4px] border border-rule px-3 py-2 text-sm">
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
