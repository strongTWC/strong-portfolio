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
        <div className="mt-8 grid gap-px bg-rule sm:grid-cols-2 xl:grid-cols-4">
          {snapshot.map((item, index) => (
            <Reveal key={item.label.en} delay={index * 0.05} className="h-full bg-canvas">
              <article className="flex h-full min-h-[168px] flex-col justify-between bg-canvas px-0 py-6 sm:px-6">
                <p
                  className={`display-latin tabular whitespace-nowrap text-ink ${
                    item.value.length > 4
                      ? "text-[2.35rem] sm:text-[2.7rem]"
                      : "text-[3.4rem] sm:text-[4rem]"
                  }`}
                >
                  {item.value}
                </p>
                <div className="mt-4">
                  <p className="text-sm font-medium text-ink">{t(item.label, lang)}</p>
                  <p className="mt-1 text-sm text-muted">{t(item.note, lang)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
