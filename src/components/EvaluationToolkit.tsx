"use client";

import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { t, type Lang } from "@/lib/types";

const sheets = [
  { src: "/images/evaluation/role-play.png", en: "Role-play assessment", th: "\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19\u0e1a\u0e17\u0e1a\u0e32\u0e17\u0e2a\u0e21\u0e21\u0e15\u0e34", note: { en: "Five observable skills, a proposed pass mark and a mandatory consent criterion.", th: "\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19 5 \u0e1e\u0e24\u0e15\u0e34\u0e01\u0e23\u0e23\u0e21 \u0e1e\u0e23\u0e49\u0e2d\u0e21\u0e40\u0e01\u0e13\u0e11\u0e4c\u0e1c\u0e48\u0e32\u0e19\u0e17\u0e35\u0e48\u0e40\u0e2a\u0e19\u0e2d\u0e41\u0e25\u0e30\u0e02\u0e49\u0e2d\u0e1a\u0e31\u0e07\u0e04\u0e31\u0e1a\u0e43\u0e19\u0e01\u0e32\u0e23\u0e02\u0e2d\u0e2d\u0e19\u0e38\u0e0d\u0e32\u0e15\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32" } },
  { src: "/images/evaluation/ojt.png", en: "On-the-job observation", th: "\u0e2a\u0e31\u0e07\u0e40\u0e01\u0e15\u0e1e\u0e24\u0e15\u0e34\u0e01\u0e23\u0e23\u0e21\u0e2b\u0e19\u0e49\u0e32\u0e07\u0e32\u0e19", note: { en: "Three interactions, with independent, prompted, missed and no-opportunity observations.", th: "\u0e15\u0e34\u0e14\u0e15\u0e32\u0e21 3 \u0e04\u0e23\u0e31\u0e49\u0e07 \u0e41\u0e22\u0e01\u0e01\u0e32\u0e23\u0e17\u0e33\u0e44\u0e14\u0e49\u0e14\u0e49\u0e27\u0e22\u0e15\u0e19\u0e40\u0e2d\u0e07 \u0e01\u0e32\u0e23\u0e01\u0e23\u0e30\u0e15\u0e38\u0e49\u0e19 \u0e42\u0e2d\u0e01\u0e32\u0e2a\u0e17\u0e35\u0e48\u0e1e\u0e25\u0e32\u0e14 \u0e41\u0e25\u0e30\u0e44\u0e21\u0e48\u0e21\u0e35\u0e42\u0e2d\u0e01\u0e32\u0e2a" } },
  { src: "/images/evaluation/follow-up.png", en: "7- and 30-day follow-up", th: "\u0e15\u0e34\u0e14\u0e15\u0e32\u0e21\u0e1c\u0e25\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48 7 \u0e41\u0e25\u0e30 30", note: { en: "Compare independent behavior and UPT with baseline; consider other influences on sales.", th: "\u0e40\u0e1b\u0e23\u0e35\u0e22\u0e1a\u0e40\u0e17\u0e35\u0e22\u0e1a\u0e1e\u0e24\u0e15\u0e34\u0e01\u0e23\u0e23\u0e21\u0e41\u0e25\u0e30 UPT \u0e01\u0e31\u0e1a\u0e01\u0e48\u0e2d\u0e19\u0e2d\u0e1a\u0e23\u0e21 \u0e42\u0e14\u0e22\u0e1e\u0e34\u0e08\u0e32\u0e23\u0e13\u0e32\u0e1b\u0e31\u0e08\u0e08\u0e31\u0e22\u0e2d\u0e37\u0e48\u0e19\u0e17\u0e35\u0e48\u0e21\u0e35\u0e1c\u0e25\u0e15\u0e48\u0e2d\u0e22\u0e2d\u0e14\u0e02\u0e32\u0e22\u0e14\u0e49\u0e27\u0e22" } },
] as const;

export function EvaluationToolkit({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const sheet = sheets[selected];
  const title = lang === "en" ? "Training Evaluation Toolkit" : "\u0e0a\u0e38\u0e14\u0e40\u0e04\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e21\u0e37\u0e2d\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19\u0e1c\u0e25\u0e01\u0e32\u0e23\u0e1d\u0e36\u0e01\u0e2d\u0e1a\u0e23\u0e21";
  const view = lang === "en" ? "View evaluation sheets" : "\u0e14\u0e39\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e41\u0e1a\u0e1a\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19";
  const close = lang === "en" ? "Close preview" : "\u0e1b\u0e34\u0e14\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07";

  return (
    <div id="evaluation-toolkit" className="mt-8 scroll-mt-24">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => { setSelected(0); setZoomed(false); dialog.current?.showModal(); }}
        className="group relative grid w-full overflow-hidden rounded-[6px] border border-rule bg-surface text-left shadow-[0_1px_2px_rgba(20,20,20,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-[0_14px_30px_rgba(20,20,20,0.09)] active:translate-y-0 active:scale-[0.99] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
        <div className="flex min-w-0 flex-col justify-center p-5 sm:p-6">
          <p className="eyebrow text-xs font-bold text-accent">{lang === "en" ? "L&D WORK SAMPLE \u00b7 VIEW ONLY" : "\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e1c\u0e25\u0e07\u0e32\u0e19 L&D \u00b7 \u0e2a\u0e33\u0e2b\u0e23\u0e31\u0e1a\u0e14\u0e39"}</p>
          <h3 className="mt-3 text-xl font-bold leading-snug">{title}</h3>
          <p className="mt-2 text-base leading-6 text-muted sm:text-sm">{lang === "en" ? "Assess learning, observe independent performance and follow up on behavior after training. Three English sample sheets from an eight-part toolkit." : "\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19\u0e01\u0e32\u0e23\u0e40\u0e23\u0e35\u0e22\u0e19\u0e23\u0e39\u0e49 \u0e2a\u0e31\u0e07\u0e40\u0e01\u0e15\u0e01\u0e32\u0e23\u0e17\u0e33\u0e07\u0e32\u0e19\u0e14\u0e49\u0e27\u0e22\u0e15\u0e19\u0e40\u0e2d\u0e07 \u0e41\u0e25\u0e30\u0e15\u0e34\u0e14\u0e15\u0e32\u0e21\u0e1e\u0e24\u0e15\u0e34\u0e01\u0e23\u0e23\u0e21\u0e2b\u0e25\u0e31\u0e07\u0e2d\u0e1a\u0e23\u0e21 \u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e20\u0e32\u0e29\u0e32\u0e2d\u0e31\u0e07\u0e01\u0e24\u0e29 3 \u0e41\u0e1a\u0e1a\u0e08\u0e32\u0e01\u0e0a\u0e38\u0e14 8 \u0e41\u0e1a\u0e1a"}</p>
          <span className="mt-5 flex min-h-11 items-center justify-between gap-2 border-t border-rule pt-4 text-sm font-semibold text-accent">
            {view}
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-accent transition-colors group-hover:bg-accent group-hover:text-surface"><ArrowRight className="size-4" aria-hidden="true" /></span>
          </span>
        </div>
        <div aria-hidden="true" className="grid grid-cols-3 items-start gap-2 overflow-hidden border-t border-rule bg-accent-soft p-4 sm:border-t-0 sm:border-l sm:p-5">
          {sheets.map((item) => (
            <div key={item.src} className="overflow-hidden rounded-[4px] border border-rule bg-white shadow-sm">
              <Image src={item.src} alt="" width={1061} height={1500} sizes="(max-width: 640px) 30vw, 180px" className="h-auto w-full" />
            </div>
          ))}
        </div>
      </button>
      <dialog ref={dialog} aria-label={title} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-[800px] overflow-y-auto rounded-[8px] border border-rule bg-surface text-ink shadow-2xl backdrop:bg-ink/60">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-rule bg-surface p-4">
          <div>
            <p className="eyebrow text-xs font-bold text-accent">{lang === "en" ? "PORTFOLIO DEMONSTRATION" : "\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e01\u0e32\u0e23\u0e19\u0e33\u0e40\u0e2a\u0e19\u0e2d"}</p>
            <h2 className="mt-1 text-xl font-bold">{title}</h2>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} aria-label={close} className="btn btn-quiet min-w-12 px-2"><X className="size-5" aria-hidden="true" /></button>
        </div>
        <div className="p-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label={view}>
            {sheets.map((item, index) => (
              <button key={item.src} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className={`min-h-11 min-w-11 rounded-[6px] border px-3 text-sm transition-colors ${selected === index ? "border-accent bg-accent font-semibold text-surface" : "border-rule bg-canvas hover:border-accent hover:text-accent"}`}>{item[lang]}</button>
            ))}
          </div>
          <p className="mt-3 text-base leading-6 text-muted sm:text-sm">{t(sheet.note, lang)}</p>
          <figure className="mt-4">
            <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)} className="btn btn-outline mb-3 sm:hidden">
              {zoomed ? (lang === "en" ? "Fit to screen" : "\u0e1e\u0e2d\u0e14\u0e35\u0e08\u0e2d") : (lang === "en" ? "Zoom in" : "\u0e02\u0e22\u0e32\u0e22\u0e20\u0e32\u0e1e")}
            </button>
            <div className="overflow-x-auto">
              <Image src={sheet.src} alt={sheet.en} width={1061} height={1500} sizes={zoomed ? "720px" : "(max-width: 800px) 90vw, 720px"} className={`mx-auto h-auto border border-rule bg-white ${zoomed ? "w-[680px] max-w-none sm:w-full sm:max-w-[720px]" : "w-full max-w-[720px]"}`} draggable={false} />
            </div>
            <figcaption className="mt-3 text-xs text-muted">{lang === "en" ? "Blank illustrative forms, not actual employee assessments or validated scoring instruments." : "\u0e41\u0e1a\u0e1a\u0e1f\u0e2d\u0e23\u0e4c\u0e21\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07 \u0e44\u0e21\u0e48\u0e43\u0e0a\u0e48\u0e1c\u0e25\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19\u0e1e\u0e19\u0e31\u0e01\u0e07\u0e32\u0e19\u0e08\u0e23\u0e34\u0e07\u0e2b\u0e23\u0e37\u0e2d\u0e40\u0e04\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e21\u0e37\u0e2d\u0e27\u0e31\u0e14\u0e17\u0e35\u0e48\u0e1c\u0e48\u0e32\u0e19\u0e01\u0e32\u0e23\u0e15\u0e23\u0e27\u0e08\u0e2a\u0e2d\u0e1a\u0e04\u0e27\u0e32\u0e21\u0e40\u0e17\u0e35\u0e48\u0e22\u0e07\u0e15\u0e23\u0e07\u0e41\u0e25\u0e49\u0e27"}</figcaption>
          </figure>
        </div>
      </dialog>
    </div>
  );
}
