"use client";

import { snapshot, ui } from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t } from "@/lib/types";
import { Reveal } from "./Reveal";

export function Snapshot() {
  const { lang } = useLanguage();

  return (
    <section className="border-b border-rule" aria-labelledby="snapshot-title">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-8">
        <Reveal>
          <p
            id="snapshot-title"
            className="eyebrow text-xs font-semibold uppercase tracking-[0.16em] text-muted"
          >
            {t(ui.snapshotTitle, lang)}
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-px bg-rule xl:grid-cols-4">
          {snapshot.map((item, index) => (
            <Reveal key={item.label.en} delay={index * 0.05} className="h-full min-w-0 bg-canvas">
              <article className="flex h-full min-w-0 flex-col bg-canvas px-3 py-4 sm:min-h-[168px] sm:justify-between sm:px-6 sm:py-6">
                <p
                  className={`display-latin tabular whitespace-nowrap text-ink ${
                    item.value.length > 4
                      ? "text-[clamp(1.5rem,6.7vw,2.35rem)] sm:text-[2.7rem]"
                      : "text-[2.65rem] sm:text-[4rem]"
                  }`}
                >
                  {item.value}
                </p>
                <div className="mt-3 sm:mt-4">
                  <p className="text-base font-medium leading-6 text-ink sm:text-sm">{t(item.label, lang)}</p>
                  <p className="mt-1 text-sm leading-5 text-muted">{t(item.note, lang)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
