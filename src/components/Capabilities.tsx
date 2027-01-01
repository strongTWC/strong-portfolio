"use client";

import { ChevronDown, Info, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { competencies, frameworks, frameworksTh, tools, ui } from "@/lib/content";
import { capabilityDetails } from "@/lib/capability-details";
import { useLanguage } from "@/lib/language";
import { t } from "@/lib/types";
import { Reveal } from "./Reveal";

type Detail = {
  key: string;
  label: string;
  anchor: HTMLButtonElement;
  kind: "tooltip" | "popover";
  pinned: boolean;
};

export function Capabilities() {
  const { lang } = useLanguage();
  const [active, setActive] = useState<Detail | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const overlayId = useId();

  function clearTimer() {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  }

  function showTip(key: string, label: string, anchor: HTMLButtonElement) {
    clearTimer();
    setActive((current) => current?.pinned ? current : { key, label, anchor, kind: "tooltip", pinned: false });
  }

  function hideTip(key: string) {
    clearTimer();
    timer.current = setTimeout(() => {
      setActive((current) => current?.kind === "tooltip" && current.key === key && !current.pinned ? null : current);
    }, 180);
  }

  function toggle(key: string, label: string, anchor: HTMLButtonElement, kind: Detail["kind"]) {
    clearTimer();
    setActive((current) => current?.key === key && current.pinned ? null : { key, label, anchor, kind, pinned: true });
  }

  useEffect(() => {
    if (!active) return;
    const current = active;
    const onOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!current.anchor.contains(target) && !overlay.current?.contains(target)) setActive(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setActive(null);
      if (current.kind === "popover") current.anchor.focus();
    };
    const onScroll = (event: Event) => {
      if (event.target instanceof Node && overlay.current?.contains(event.target)) return;
      setActive(null);
    };
    const onResize = () => setActive(null);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    if (current.kind === "popover") closeButton.current?.focus();
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  function toolChip(key: string, label: string) {
    const opened = active?.key === key;
    return (
      <li key={key}>
        <button
          type="button"
          className={`chip inline-flex min-h-11 items-center gap-1.5 text-left transition-colors hover:border-accent hover:text-accent ${opened ? "border-accent bg-accent-soft text-accent" : ""}`}
          aria-haspopup="dialog"
          aria-expanded={opened}
          aria-controls={opened ? overlayId : undefined}
          onClick={(event) => toggle(key, label, event.currentTarget, "popover")}
        >
          {label}
          <ChevronDown aria-hidden="true" className={`size-3.5 shrink-0 transition-transform ${opened ? "rotate-180" : ""}`} />
        </button>
      </li>
    );
  }

  const detail = active ? capabilityDetails[active.key] : null;
  const panel = active && detail && typeof document !== "undefined" ? (() => {
    const rect = active.anchor.getBoundingClientRect();
    const width = Math.min(344, document.documentElement.clientWidth - 24);
    const left = Math.max(12, Math.min(rect.left, document.documentElement.clientWidth - width - 12));
    const below = window.innerHeight - rect.bottom - 20;
    const above = rect.top - 20;
    const useAbove = below < 190 && above > below;
    return createPortal(
      <div
        id={overlayId}
        ref={overlay}
        role={active.kind === "tooltip" ? "tooltip" : "dialog"}
        aria-label={active.kind === "popover" ? active.label : undefined}
        className={`fixed z-[70] overflow-y-auto rounded-[6px] border border-rule border-t-[3px] border-t-accent p-4 text-ink shadow-[0_12px_32px_rgba(20,20,20,0.15)] ${active.kind === "popover" ? "popover-glass" : "bg-surface"}`}
        style={{ width, left, ...(useAbove ? { bottom: window.innerHeight - rect.top + 8 } : { top: rect.bottom + 8 }), maxHeight: Math.max(100, Math.min(340, useAbove ? above : below)) }}
        onPointerEnter={clearTimer}
        onPointerLeave={() => { if (active.kind === "tooltip" && !active.anchor.matches(":focus-visible")) hideTip(active.key); }}
      >
        <div className="flex items-start justify-between gap-2">
          <p className="text-base font-bold leading-snug">{active.label}</p>
          {active.kind === "popover" ? (
            <button ref={closeButton} type="button" className="inline-flex size-11 shrink-0 items-center justify-center rounded-[6px] border border-rule hover:border-accent hover:text-accent" aria-label={t(ui.close, lang)} onClick={() => { setActive(null); active.anchor.focus(); }}>
              <X aria-hidden="true" className="size-4" />
            </button>
          ) : null}
        </div>
        <p className="mt-2 inline-block rounded-[4px] bg-accent-soft px-2 py-1 text-xs font-semibold text-accent-hover">{t(detail.status, lang)}</p>
        <p className="mt-3 text-sm leading-6 text-muted">{t(detail.body, lang)}</p>
      </div>,
      document.body,
    );
  })() : null;

  return (
    <section id="capabilities" className="border-b border-rule" aria-labelledby="capabilities-title">
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-24 sm:px-8">
        <Reveal>
          <h2 id="capabilities-title" className="display text-[clamp(2.6rem,5vw,4.2rem)]">{t(ui.capabilitiesTitle, lang)}</h2>
        </Reveal>
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="eyebrow text-sm font-semibold uppercase tracking-[0.14em] text-muted">{t(ui.competencies, lang)}</h3>
            <ol className="mt-4">
              {competencies.map((item, index) => {
                const key = item.title.en;
                const label = t(item.title, lang);
                const opened = active?.key === key;
                return (
                  <li key={key} className="border-t border-rule">
                    <button type="button" className="group grid w-full grid-cols-[3rem_minmax(0,1fr)_1.25rem] items-start gap-3 rounded-[4px] py-4 text-left transition-colors hover:bg-accent-soft focus-visible:bg-accent-soft"
                      aria-describedby={opened ? overlayId : undefined}
                      aria-expanded={opened}
                      onPointerEnter={(event) => { if (event.pointerType === "mouse") showTip(key, label, event.currentTarget); }}
                      onPointerLeave={() => { if (!active?.anchor.matches(":focus-visible")) hideTip(key); }}
                      onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) showTip(key, label, event.currentTarget); }}
                      onBlur={() => hideTip(key)}
                      onClick={(event) => toggle(key, label, event.currentTarget, "tooltip")}
                    >
                      <span className="display-latin tabular text-2xl text-accent">{String(index + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink">{label}</span>
                        <span className="mt-1 block text-sm leading-6 text-muted">{t(item.note, lang)}</span>
                      </span>
                      <Info aria-hidden="true" className="mt-0.5 size-4 text-muted/70 group-hover:text-accent" />
                    </button>
                  </li>
                );
              })}
            </ol>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="eyebrow text-sm font-semibold uppercase tracking-[0.14em] text-muted">{t(ui.frameworksTools, lang)}</h3>
            <div className="mt-4 border-t border-rule pt-5">
              <p className="text-sm font-semibold text-ink">{t(ui.frameworks, lang)}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{frameworks.map((item) => toolChip(item, lang === "th" ? frameworksTh[item] : item))}</ul>
            </div>
            <div className="mt-8 border-t border-rule pt-5">
              <p className="text-sm font-semibold text-ink">{t(ui.digital, lang)}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{tools.map((item) => toolChip(item, item))}</ul>
            </div>
          </Reveal>
        </div>
      </div>
      {panel}
    </section>
  );
}
