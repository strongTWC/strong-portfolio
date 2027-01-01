"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  featuredProjects,
  hr,
  projects,
  ui,
} from "@/lib/content";
import { useLanguage } from "@/lib/language";
import { t, type Project, type ProjectCategory } from "@/lib/types";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { Reveal } from "./Reveal";
import { EvaluationToolkit } from "./EvaluationToolkit";

type Filter = "all" | ProjectCategory;

const filters: { id: Filter; key: "filterAll" | "filterLd" | "filterInitiatives" | "filterApps" }[] = [
  { id: "all", key: "filterAll" },
  { id: "initiative", key: "filterInitiatives" },
  { id: "ld", key: "filterLd" },
  { id: "app", key: "filterApps" },
];

const coverProjects = [
  { slug: "skincare-sales-boost", src: "/images/archive/cover-09.jpg" },
  { slug: "luxury-service-protocol", src: "/images/archive/cover-01.jpg" },
  { slug: "grow-coaching", src: "/images/archive/cover-02.jpg" },
] as const;

function categoryLabel(category: ProjectCategory, lang: "en" | "th") {
  if (category === "ld") return t(ui.categoryLd, lang);
  if (category === "initiative") return t(ui.categoryInitiative, lang);
  return t(ui.categoryApp, lang);
}

export function Work() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);
  // Phones show 3 archive cards until "View more"; CSS only, so SSR matches.
  // "All" then hides only the last group: interactive apps.
  const [expanded, setExpanded] = useState(false);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  const spotlight = coverProjects.flatMap(({ slug, src }) => {
    const project = visible.find((item) => item.slug === slug);
    return project ? [{ project, src }] : [];
  });
  const spotlightSlugs = new Set(spotlight.map(({ project }) => project.slug));
  const rest = visible.filter((project) => !spotlightSlugs.has(project.slug));

  return (
    <>
      <section id="work" className="border-b border-rule" aria-labelledby="work-title">
        <div className="mx-auto w-full max-w-[1280px] px-5 pb-12 pt-14 sm:px-8 lg:pb-16 lg:pt-24">
          <div className="grid gap-6 lg:gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
            <Reveal>
              <p className="eyebrow text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {lang === "en" ? "3 CASE STUDIES" : "3 กรณีศึกษา"}
              </p>
              <h2
                id="work-title"
                className="display mt-3 text-[clamp(2.8rem,6vw,4.6rem)]"
              >
                {t(ui.selectedProjects, lang)}
              </h2>
              <p className="mt-4 max-w-sm text-base leading-6 text-muted sm:text-sm sm:leading-7">
                {t(ui.selectedLead, lang)}
              </p>
              <a
                href="#archive"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent"
              >
                {t(ui.viewArchive, lang)}
                <ArrowRight className="size-4" strokeWidth={1.6} />
              </a>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {featuredProjects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.06} className={project.slug === "skincare-sales-boost" ? "sm:col-span-2" : undefined}>
                  <FeaturedCaseCard
                    project={project}
                    onOpen={() => setActive(project)}
                  />
                </Reveal>
              ))}
            </div>
          </div>
          <EvaluationToolkit lang={lang} />
        </div>
      </section>

      <section
        id="archive"
        className="border-b border-rule bg-surface"
        aria-labelledby="archive-title"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 pb-16 pt-24 sm:px-8">
          <Reveal>
            <p className="eyebrow mb-3 text-xs font-bold text-accent">{lang === "en" ? "PROJECT INDEX" : "สารบัญผลงาน"}</p>
            <h2
              id="archive-title"
              className="display text-[clamp(2.6rem,6vw,5.4rem)]"
            >
              {t(ui.archiveTitle, lang)}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-6 text-muted sm:text-sm sm:leading-7">
              {t(ui.archiveLead, lang)}
            </p>
          </Reveal>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label={t(ui.archiveTitle, lang)}
          >
            {filters.map((item) => {
              const selected = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setFilter(item.id);
                    setExpanded(false);
                  }}
                  className={`min-h-11 min-w-11 rounded-[6px] border px-3.5 text-[13px] transition-all duration-150 active:scale-[0.98] ${
                    selected
                      ? "border-accent bg-accent font-semibold text-surface"
                      : "border-rule bg-canvas text-ink hover:border-accent hover:text-accent"
                  }`}
                >
                  {t(ui[item.key], lang)}
                </button>
              );
            })}
          </div>

          {spotlight.length > 0 ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3" data-archive-spotlight>
              {spotlight.map(({ project, src }) => (
                <ArchiveCoverCard key={project.slug} project={project} src={src} onOpen={() => setActive(project)} />
              ))}
            </div>
          ) : null}

          {/* Keep every remaining project in its existing category and filter. */}
          <div id="archive-list" className="mt-8 space-y-10">
            {filters.map((group) => {
              const items = rest.filter((project) => project.category === group.id);
              if (items.length === 0) return null;
              return (
                <div
                  key={group.id}
                  className={!expanded && filter === "all" && spotlight.length === 3 ? "max-md:hidden" : (!expanded && filter === "all" && group.id === "app" ? "max-md:hidden" : "")}
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-rule pb-3">
                    <h3 className="text-lg font-semibold text-ink">{t(ui[group.key], lang)}</h3>
                    <p className="text-sm text-muted">
                      {items.length}
                    </p>
                  </div>
                  <div
                    className={`mt-4 grid gap-4 md:grid-cols-2 ${
                      group.id === "ld" ? "xl:grid-cols-3" : "lg:grid-cols-3"
                    } ${!expanded && filter !== "all" ? (spotlight.length === 2 ? "max-md:[&>*:nth-child(n+2)]:hidden" : spotlight.length === 1 ? "max-md:[&>*:nth-child(n+3)]:hidden" : "max-md:[&>*:nth-child(n+4)]:hidden") : ""}`}
                  >
                    {items.map((project) => (
                      <ProjectCard
                        key={project.slug}
                        project={project}
                        onOpen={() => setActive(project)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {visible.length > 3 ? (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="archive-list"
              onClick={(event) => {
                // Render first, so the scroll below measures the shorter page.
                flushSync(() => setExpanded(!expanded));
                if (expanded) {
                  event.currentTarget.scrollIntoView({ block: "center", behavior: "instant" });
                }
              }}
              className="btn btn-outline mt-4 w-full md:hidden"
            >
              {t(expanded ? ui.showLess : ui.viewMore, lang)}
            </button>
          ) : null}
        </div>
      </section>

      <CaseDrawer project={active} onClose={() => setActive(null)} />
    </>
  );
}

function CaseNumber({ index }: { index: string }) {
  return (
    <span className="inline-flex items-center rounded-[4px] border border-rule bg-canvas px-2 py-1 font-display text-[11px] font-bold tracking-[0.12em] tabular-nums text-muted">
      CASE {index}
    </span>
  );
}

function ArchiveCoverCard({
  project,
  src,
  onOpen,
}: {
  project: Project;
  src: string;
  onOpen: () => void;
}) {
  const { lang } = useLanguage();
  const highlighted = project.slug === "skincare-sales-boost";
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onOpen}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-rule bg-white text-left shadow-[0_1px_2px_rgba(20,20,20,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-[0_14px_30px_rgba(20,20,20,0.09)] active:translate-y-0 active:scale-[0.99] active:border-accent focus-visible:border-accent`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
      <div className="relative aspect-[2/1] w-full overflow-hidden bg-canvas md:aspect-video">
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 400px"
          className="object-cover object-[center_45%] grayscale contrast-105"
        />
      </div>
      <div className="flex w-full flex-1 flex-col p-5 md:p-6">
        <div className="flex items-start justify-between gap-2">
          <CaseNumber index={project.index} />
          <div className="flex flex-col items-end gap-1.5">
            {highlighted ? (
              <span className="eyebrow text-[11px] font-bold text-accent">
                {lang === "en" ? "Featured" : "\u0e1c\u0e25\u0e07\u0e32\u0e19\u0e40\u0e14\u0e48\u0e19"}
              </span>
            ) : null}
            {project.category !== "ld" ? (
              <span className="rounded-[4px] bg-accent-soft px-2 py-1 text-xs font-semibold leading-5 text-accent-hover">{t(project.status, lang)}</span>
            ) : null}
          </div>
        </div>
        <h3 className="mt-4 text-xl font-bold leading-snug text-ink">{t(project.title, lang)}</h3>
        <p className="mt-2 text-base font-semibold leading-6 text-ink sm:text-sm">{t(project.kicker, lang)}</p>
        {highlighted && project.facts ? (
          <p className="mt-2 text-base leading-6 text-muted sm:text-sm">
            {project.facts.slice(0, 2).map((fact) => t(fact, lang)).join(". ")}.
          </p>
        ) : (
          <p className="mt-2 text-base leading-6 text-muted sm:text-sm">{t(project.summary, lang)}</p>
        )}
        <span className="mt-auto block w-full pt-5">
          <span className="flex min-h-11 items-center justify-between gap-2 border-t border-rule pt-4 text-sm font-semibold text-accent">
            {t(ui.openCase, lang)}
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-accent text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-surface">
              <ArrowRight className="size-4" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </span>
        </span>
      </div>
    </button>
  );
}

function FeaturedCaseCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { lang } = useLanguage();
  const highlighted = project.slug === "skincare-sales-boost";
  return (
    <button type="button" aria-haspopup="dialog" onClick={onOpen}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[6px] border p-4 text-left shadow-[0_1px_2px_rgba(20,20,20,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-[0_14px_30px_rgba(20,20,20,0.09)] active:translate-y-0 active:scale-[0.99] active:border-accent focus-visible:border-accent sm:p-5 ${highlighted ? "border-accent/30 bg-accent-soft" : "border-rule bg-surface"}`}>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      <div className={`grid w-full gap-4 ${highlighted ? "sm:grid-cols-[minmax(0,1fr)_minmax(100px,0.4fr)]" : ""}`}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <CaseNumber index={project.index} />
            {highlighted ? <span className="rounded-[4px] bg-surface px-2 py-1 text-xs font-semibold text-accent">{t(project.status, lang)}</span> : null}
          </div>
          <h3 className={`mt-3 font-bold leading-snug text-ink ${highlighted ? "text-xl sm:text-2xl" : "text-lg"}`}>{t(project.title, lang)}</h3>
          {highlighted && project.facts ? (
            <ul className="mt-2 space-y-1 text-base leading-6 text-ink sm:text-sm">
              {project.facts.slice(0, 2).map((fact) => <li key={fact.en}>{t(fact, lang)}</li>)}
            </ul>
          ) : <p className="mt-2 text-base leading-6 text-muted sm:text-sm">{t(project.summary, lang)}</p>}
        </div>
        {highlighted ? (
          <div className="relative hidden min-h-[110px] overflow-hidden rounded-[4px] border border-rule sm:block">
            <Image src="/images/archive/cover-09.jpg" alt="" fill sizes="(min-width: 1024px) 230px, 180px" className="object-cover grayscale contrast-105" />
          </div>
        ) : null}
      </div>
      <span className="mt-auto block w-full pt-4">
        <span className="flex min-h-11 items-center justify-between gap-2 border-t border-rule pt-3 text-sm font-semibold text-accent">
          {t(ui.openCase, lang)}
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-accent transition-colors group-hover:bg-accent group-hover:text-surface"><ArrowRight className="size-4" strokeWidth={1.6} aria-hidden="true" /></span>
        </span>
      </span>
    </button>
  );
}

function ProjectCard({
  project,
  onOpen,
  featured = false,
}: {
  project: Project;
  onOpen: () => void;
  featured?: boolean;
}) {
  const { lang } = useLanguage();
  // In the archive the group heading carries the status, and each type gets its own density.
  const compact = !featured && project.category === "app";
  const videoSeconds = project.slug === "konvy-ba-studio" ? "31.5" : project.slug === "beautrium-interview-studio" ? "26" : null;
  const hasVideo = videoSeconds !== null;
  const points =
    !featured && project.category === "initiative"
      ? (project.facts ?? project.deliverables)
      : null;
  const Title = featured ? "h3" : "h4";

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onOpen}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-rule p-5 text-left shadow-[0_1px_2px_rgba(20,20,20,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-[0_14px_30px_rgba(20,20,20,0.09)] active:translate-y-0 active:scale-[0.99] active:border-accent focus-visible:border-accent ${
        featured ? "min-h-[280px] bg-surface" : "bg-canvas"
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <CaseNumber index={project.index} />
        {hasVideo ? (
          <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-accent-soft px-2 py-1 text-xs font-semibold text-accent-hover">
            <Play aria-hidden="true" className="size-3.5" />
            {lang === "th" ? `วิดีโอ ${videoSeconds} วิ` : `${videoSeconds}s video`}
          </span>
        ) : null}
        {featured && project.category !== "ld" ? (
          <span className="rounded-[4px] bg-accent-soft px-2 py-1 text-xs font-semibold leading-5 text-accent-hover">
            {t(project.status, lang)}
          </span>
        ) : null}
      </div>
      {compact ? null : (
        <div className="mt-5 h-px w-10 bg-accent transition-all group-hover:w-16" />
      )}
      <Title className={`text-lg font-semibold leading-snug text-ink ${compact ? "mt-2" : "mt-4"}`}>
        {t(project.title, lang)}
      </Title>
      {compact ? null : (
        <p className="mt-2 text-base leading-6 text-muted sm:text-sm">{t(project.kicker, lang)}</p>
      )}
      {points ? (
        <ul className="mt-3 space-y-1.5">
          {points.map((item) => (
            <li key={item.en} className="flex gap-2 text-base leading-6 text-ink sm:text-sm">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-accent" />
              {t(item, lang)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 line-clamp-3 text-base leading-6 text-muted sm:text-sm">
          {featured && project.slug === "skincare-sales-boost" && project.facts
            ? project.facts.slice(0, 2).map((fact) => t(fact, lang)).join(". ") + "."
            : t(project.summary, lang)}
        </p>
      )}
      <span className="mt-auto block w-full pt-5">
        <span className="flex min-h-11 items-center justify-between gap-2 border-t border-rule pt-4 text-sm font-semibold text-accent">
          {hasVideo ? (lang === "th" ? "ดูเดโมและรายละเอียด" : "Watch demo & details") : t(ui.openCase, lang)}
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-surface">
            <ArrowRight className="size-4" strokeWidth={1.6} />
          </span>
        </span>
      </span>
    </button>
  );
}

function CaseDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const isKonvyVideo = project?.slug === "konvy-ba-studio";
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const dialog = document.querySelector<HTMLElement>("[role='dialog']");
      if (!dialog) return;
      const focusable = dialog.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), video[controls]",
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-ink/35"
            aria-label={t(ui.close, lang)}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            className="relative z-10 flex h-full w-full max-w-[520px] flex-col overflow-y-auto border-l border-rule bg-canvas"
            initial={reduced ? false : { x: 40 }}
            animate={{ x: 0 }}
            exit={{ x: 40 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-rule bg-canvas/95 px-5 py-3 backdrop-blur-md">
              <CaseNumber index={project.index} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[6px] border border-rule transition-all duration-150 hover:border-accent hover:bg-accent-soft hover:text-accent active:scale-[0.98]"
              >
                <X strokeWidth={1.5} />
                <span className="sr-only">{t(ui.close, lang)}</span>
              </button>
            </div>

            <div className="flex flex-1 flex-col px-5 py-6">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-[4px] border border-rule px-2 py-1 text-xs font-semibold text-muted">
                  {categoryLabel(project.category, lang)}
                </span>
                <span className="rounded-[4px] bg-accent-soft px-2 py-1 text-xs font-semibold text-accent-hover">
                  {t(project.status, lang)}
                </span>
              </div>
              <h2 id="case-title" className="mt-4 text-2xl font-semibold leading-snug">
                {t(project.title, lang)}
              </h2>
              <p className="mt-3 text-base leading-6 text-muted sm:text-sm sm:leading-7">
                {t(project.summary, lang)}
              </p>

              {(isKonvyVideo || project.slug === "beautrium-interview-studio") ? (
                <figure className="mt-4 rounded-[10px] border border-rule bg-surface p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="eyebrow text-xs font-bold text-accent">{lang === "th" ? "ตัวอย่างผลงานส่วนตัว" : "Independent portfolio concept"}</p>
                    <span className="rounded-[4px] bg-canvas px-2 py-1 text-xs font-semibold text-muted">{isKonvyVideo ? "0:31.5" : "0:26"}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{isKonvyVideo ? "KONVY Training Excellence" : "BEAUTRIUM Mobile UI Demo"}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink">{isKonvyVideo ? (lang === "th" ? "เทียบกันแดด · เทียบราคาหน้าร้านกับแอป · โปรโมชันและบทพูดสำหรับ BA" : "Sunscreen comparison · store vs. app prices · promotional guidance and talking points for BAs") : (lang === "th" ? "ถาม 3 ข้อ · เปรียบเทียบสูตร · Microlearning พร้อม Feedback" : "Three questions · product comparison · microlearning with feedback")}</p>
                  <video
                    className="mx-auto mt-4 block aspect-[9/16] max-h-[64svh] w-full max-w-[300px] rounded-[8px] bg-ink object-contain"
                    controls
                    playsInline
                    preload="none"
                    poster={isKonvyVideo ? "/videos/konvy-training-excellence-poster.jpg" : "/videos/beautrium-mobile-ui-poster.jpg"}
                    aria-label={isKonvyVideo ? (lang === "th" ? "วิดีโอตัวอย่าง KONVY Training Excellence ความยาว 31.5 วินาที" : "KONVY Training Excellence demo video, 31.5 seconds") : (lang === "th" ? "วิดีโอตัวอย่างการใช้งาน BEAUTRIUM Mobile UI ความยาว 26 วินาที" : "BEAUTRIUM Mobile UI demo video, 26 seconds")}
                    aria-describedby={isKonvyVideo ? "konvy-video-note" : "beautrium-video-note"}
                  >
                    <source src={isKonvyVideo ? "/videos/konvy-training-excellence.mp4" : "/videos/beautrium-mobile-ui.mp4"} type="video/mp4" />
                    {lang === "th" ? "เบราว์เซอร์นี้ไม่รองรับการเล่นวิดีโอ" : "Your browser does not support this video."}
                  </video>
                  <figcaption id={isKonvyVideo ? "konvy-video-note" : "beautrium-video-note"} className="mt-4 text-xs leading-5 text-muted">
                    {isKonvyVideo ? (lang === "th" ? "แนวคิดอิสระโดย TAWATCHAI JARCHAIYAPHUM ไม่ใช่แอปทางการของ KONVY ราคา โปรโมชัน และข้อมูลบนหน้าจอเป็นตัวอย่าง ไม่ใช่ข้อมูลสดหรือผลการใช้งานจริง" : "Independent concept by TAWATCHAI JARCHAIYAPHUM, not an official KONVY application. Prices, promotions and on-screen data are illustrative, not live information or measured results.") : (lang === "th" ? "ต้นแบบอิสระโดย TAWATCHAI JARCHAIYAPHUM ไม่ใช่แอปทางการของ BEAUTRIUM ข้อมูล ราคา คะแนน 10/10 แผนทดลอง 30 วัน และเป้าหมาย 80% เป็นตัวอย่างหรือข้อเสนอ ไม่ใช่ผลการใช้งานจริง" : "Independent concept by TAWATCHAI JARCHAIYAPHUM, not an official BEAUTRIUM application. Data, prices, the 10/10 score, 30-day pilot and 80% target are illustrative or proposed, not measured results.")}
                  </figcaption>
                </figure>
              ) : null}

              {project.facts ? (
                <div className="mt-4 rounded-[6px] border border-accent/15 bg-accent-soft p-4">
                  <p className="eyebrow text-xs font-bold uppercase tracking-[0.14em] text-accent">
                    {t(ui.facts, lang)}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {project.facts.map((item) => (
                      <li key={item.en} className="text-base leading-6 text-ink sm:text-sm">
                        {t(item, lang)}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.slug === "skincare-sales-boost" ? (
                <div className="mt-4 rounded-[6px] border border-rule bg-surface p-4">
                  <p className="text-sm font-semibold text-ink">{t(hr.workSamples, lang)}</p>
                  <p className="mt-2 text-xs leading-6 text-muted">{t(hr.samples, lang)}</p>
                  <div className="mt-3 grid gap-2">
                    <a className="btn btn-outline text-sm" href="https://tawatchai-portfolio-nine.vercel.app/work-samples/skincare-30-minute-lesson-plan-v3.pdf">{t(hr.lessonPlan, lang)}</a>
                    <a className="btn btn-outline text-sm" href="https://tawatchai-portfolio-nine.vercel.app/work-samples/skincare-floor-coaching-guide-v3.pdf">{t(hr.guide, lang)}</a>
                  </div>
                </div>
              ) : null}

              <div className="mt-6 border-t border-rule pt-5">
                <p className="eyebrow text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {t(ui.deliverables, lang)}
                </p>
                <ul className="mt-3 space-y-2">
                  {project.deliverables.map((item) => (
                    <li
                      key={item.en}
                      className="text-base leading-6 text-ink sm:text-sm"
                    >
                      {t(item, lang)}
                    </li>
                  ))}
                </ul>
              </div>

              {project.casePage ? (
                <Link href={t(project.casePage, lang)} className="btn btn-primary group mt-5">
                  {t(ui.fullCase, lang)}
                  <ArrowRight
                    className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Link>
              ) : null}

              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary group mt-5"
                >
                  {t(ui.openLive, lang)}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </a>
              ) : null}
              {project.slug !== "skincare-sales-boost" ? <DrawerBlock label={t(ui.context, lang)} body={t(project.context, lang)} /> : null}
              <DrawerBlock label={t(ui.framework, lang)} body={t(project.framework, lang)} />
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function DrawerBlock({ label, body }: { label: string; body: string }) {
  return (
    <div className="mt-6 border-t border-rule pt-5">
      <p className="eyebrow text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </p>
      <p className="mt-2 text-base leading-6 text-ink sm:text-sm sm:leading-7">{body}</p>
    </div>
  );
}
