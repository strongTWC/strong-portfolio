"use client";

import { ArrowRight, Check, Copy, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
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
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const field = document.createElement("textarea");
      field.value = EMAIL;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <footer id="connect" className="bg-canvas">
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-24 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(200px,240px)_minmax(0,1.15fr)] lg:items-start">
          <Reveal>
            <h2 className="display text-[clamp(3rem,7vw,5.4rem)]">
              {t(ui.connectTitle, lang)}
            </h2>
            <div className="mt-4 h-px w-16 bg-accent" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              {t(ui.connectLead, lang)}
            </p>
          </Reveal>

          <Reveal delay={0.04}>
            <figure className="mx-auto w-full max-w-[240px] border border-rule bg-surface lg:mx-0 lg:max-w-none">
              <Image
                src="/images/tong-connect.webp"
                alt={t(ui.connectPortraitAlt, lang)}
                width={1152}
                height={1440}
                className="aspect-[4/5] h-auto w-full object-cover"
              />
            </figure>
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
                    className="inline-flex min-h-11 items-center gap-2 rounded-[6px] border border-rule px-3 text-sm font-semibold text-ink transition-all duration-150 hover:border-accent hover:bg-accent-soft hover:text-accent active:scale-[0.98]"
                  >
                    {copied ? (
                      <Check className="size-4" strokeWidth={1.6} />
                    ) : (
                      <Copy className="size-4" strokeWidth={1.6} />
                    )}
                    {copied ? t(ui.copied, lang) : t(ui.copyEmail, lang)}
                  </button>
                  <p className="sr-only" aria-live="polite">
                    {copied ? t(ui.copied, lang) : ""}
                  </p>
                </div>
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
                  className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-ink hover:text-accent"
                >
                  linkedin.com/in/tawatchaij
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
              className="group mt-2 flex min-h-[180px] flex-col justify-between rounded-[6px] border border-ink/80 p-5 transition-all duration-150 hover:border-accent hover:bg-accent-soft/40 active:scale-[0.99]"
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
