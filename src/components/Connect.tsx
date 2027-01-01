"use client";

import { ArrowRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EMAIL, LINKEDIN, ui } from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t } from "@/lib/types";
import { Reveal } from "./Reveal";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="17" height="17" />
      <path d="M8 10.5V16.5" />
      <path d="M8 7.8v.2" />
      <path d="M12 16.5v-3.4c0-1.3.8-2.1 1.9-2.1 1.2 0 1.9.8 1.9 2.1v3.4" />
    </svg>
  );
}

export function Connect() {
  const { lang } = useLanguage();
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copied = copyStatus === "copied";
  const feedback = copied
    ? (lang === "th" ? "คัดลอกอีเมลแล้ว" : "Email copied")
    : copyStatus === "failed"
      ? (lang === "th" ? "คัดลอกไม่สำเร็จ กรุณาเลือกคัดลอกจากข้อความ" : "Couldn't copy. Please select the email.")
      : "";

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  async function copyEmail() {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    let success = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      success = true;
    } catch {
      const previousFocus = document.activeElement as HTMLElement | null;
      const field = document.createElement("textarea");
      field.value = EMAIL;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      try {
        field.select();
        success = document.execCommand("copy");
      } catch {
        success = false;
      } finally {
        field.remove();
        previousFocus?.focus({ preventScroll: true });
      }
    }
    setCopyStatus(success ? "copied" : "failed");
    if (success) resetTimer.current = setTimeout(() => setCopyStatus("idle"), 3000);
  }

  return (
    <footer id="connect" className="bg-canvas">
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-24 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
          <Reveal>
            <h2 className="display text-[clamp(3rem,7vw,5.4rem)]">
              {t(ui.connectTitle, lang)}
            </h2>
            <div className="mt-4 h-px w-16 bg-accent" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              {t(ui.connectLead, lang)}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="space-y-5">
            <div className="flex items-start gap-3 border-t border-rule pt-4">
              <Mail className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.5} />
              <div className="min-w-0 flex-1">
                <p className="eyebrow text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {t(ui.email, lang)}
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex min-h-11 items-center break-all text-sm font-medium text-ink hover:text-accent"
                  >
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className={`btn min-w-11 ${copied ? "btn-outline bg-accent-soft" : "btn-quiet"}`}
                  >
                    {copied ? (
                      <Check className="size-4" strokeWidth={1.6} />
                    ) : (
                      <Copy className="size-4" strokeWidth={1.6} />
                    )}
                    {copied ? t(ui.copied, lang) : t(ui.copyEmail, lang)}
                  </button>
                </div>
                <p role="status" className={`mt-1 min-h-5 text-xs font-medium ${copyStatus === "failed" ? "text-ink" : "text-accent"}`}>
                  {feedback}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-rule pt-4">
              <span className="mt-1 text-accent">
                <LinkedInIcon />
              </span>
              <div>
                <p className="eyebrow text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {t(ui.linkedin, lang)}
                </p>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center gap-2 break-all text-sm font-medium text-ink transition-colors hover:text-accent active:text-accent"
                >
                  linkedin.com/in/tawatchaij
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-accent -rotate-45" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-rule pt-4">
              <MapPin className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.5} />
              <div>
                <p className="eyebrow text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {t(ui.locationLabel, lang)}
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {t(ui.location, lang)}
                </p>
              </div>
            </div>

            <a
              href={`mailto:${EMAIL}`}
              className="group mt-2 flex min-h-[180px] flex-col justify-between gap-6 rounded-[6px] bg-accent-hover p-6 text-surface transition-all duration-200 hover:-translate-y-1 hover:bg-accent hover:shadow-[0_14px_30px_rgba(0,122,77,0.25)] active:translate-y-0 active:scale-[0.99]"
            >
              <p className="display text-[2.4rem] leading-[0.9]">
                {t(ui.ctaCard, lang)}
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                {t(ui.letsConnect, lang)}
                <ArrowRight
                  className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </span>
            </a>
          </Reveal>
        </div>

        <p className="mt-12 border-t border-rule pt-5 text-sm text-muted">
          {t(ui.copyright, lang)}
        </p>
      </div>
    </footer>
  );
}
