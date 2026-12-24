"use client";

import {
  competencies,
  frameworks,
  frameworksTh,
  tools,
  ui,
} from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t } from "@/lib/types";
import { Reveal } from "./Reveal";

export function Capabilities() {
  const { lang } = useLanguage();

  return (
    <section
      id="capabilities"
      className="border-b border-rule"
      aria-labelledby="capabilities-title"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-24 sm:px-8">
        <Reveal>
          <h2
            id="capabilities-title"
            className="display text-[clamp(2.6rem,5vw,4.2rem)]"
          >
            {t(ui.capabilitiesTitle, lang)}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="eyebrow text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              {t(ui.competencies, lang)}
            </h3>
            <ol className="mt-4">
              {competencies.map((item, index) => (
                <li
                  key={item.title.en}
                  className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 border-t border-rule py-4"
                >
                  <span className="display-latin tabular text-2xl text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{t(item.title, lang)}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      {t(item.note, lang)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="eyebrow text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              {t(ui.frameworksTools, lang)}
            </h3>

            <div className="mt-4 border-t border-rule pt-5">
              <p className="text-sm font-semibold text-ink">{t(ui.frameworks, lang)}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {frameworks.map((item) => (
                  <li
                    key={item}
                    className="rounded-[4px] border border-rule px-3 py-2 text-sm text-ink"
                  >
                    {lang === "th" ? frameworksTh[item] : item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-rule pt-5">
              <p className="text-sm font-semibold text-ink">{t(ui.digital, lang)}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tools.map((item) => (
                  <li
                    key={item}
                    className="rounded-[4px] border border-rule px-3 py-2 text-sm text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
