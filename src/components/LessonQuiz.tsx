"use client";

import { useState } from "react";
import { hr } from "@/lib/content";
import { t, type Lang } from "@/lib/types";

const options = [
  { key: "A", text: hr.quizA },
  { key: "B", text: hr.quizB },
  { key: "C", text: hr.quizC },
];

export function LessonQuiz({ lang }: { lang: Lang }) {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div>
      <div className="grid gap-2.5">
        {options.map(({ key, text }) => (
          <button
            key={key}
            type="button"
            aria-pressed={picked === key}
            onClick={() => setPicked(key)}
            className="flex min-h-14 items-center gap-3 rounded-[6px] border border-rule bg-canvas px-3.5 py-2.5 text-left font-medium transition-all duration-150 hover:border-accent active:scale-[0.99] aria-pressed:border-accent aria-pressed:bg-accent-soft"
          >
            <span className="font-display text-2xl font-extrabold text-accent">
              {key}
            </span>
            {t(text, lang)}
          </button>
        ))}
      </div>
      <div role="status">
        {picked && (
          <div className="mt-2.5 rounded-[6px] border border-accent bg-canvas p-3.5">
            <p className="font-bold">{t(hr.quizAnswer, lang)}</p>
            <p className="mt-2">{t(hr.quizWhy, lang)}</p>
            <p className="mt-2 text-sm text-muted">{t(hr.quizNote, lang)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
