import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LessonQuiz } from "@/components/LessonQuiz";
import { EMAIL, LINKEDIN, hr } from "@/lib/content";
import { t, type Lang } from "@/lib/types";

function Point({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mb-1 font-semibold text-ink">{title}</h4>
      {children}
    </div>
  );
}

function CaseCard({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="min-w-0 rounded-xl border border-rule bg-surface p-5 shadow-sm sm:p-6">
      <p className="font-display text-sm font-bold uppercase tracking-wider text-accent">
        {label}
      </p>
      <h3 className="mt-2 mb-3 text-xl leading-snug font-bold">{title}</h3>
      <div className="space-y-3 text-base leading-relaxed text-muted">{children}</div>
    </article>
  );
}

export function HrView({ lang }: { lang: Lang }) {
  const c = (key: keyof typeof hr) => t(hr[key], lang);
  const copy = (en: string, th: string) => (lang === "en" ? en : th);

  return (
    <main id="main" lang={lang} className="leading-relaxed">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <div className="flex justify-end pt-4">
          <Link
            href={lang === "th" ? "/hr/en" : "/hr"}
            hrefLang={lang === "th" ? "en" : "th"}
            lang={lang === "th" ? "en" : "th"}
            className="btn btn-quiet"
          >
            {c("switchLang")}
          </Link>
        </div>

        <section className="pt-5 pb-10 lg:pt-8 lg:pb-12">
          <div className="rounded-2xl border border-rule bg-surface p-5 shadow-sm sm:p-8">
            <div className="flex items-center gap-4 border-b border-rule pb-5 sm:gap-6">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-accent-soft ring-2 ring-accent/20 sm:size-28">
                <Image
                  src="/images/tong-hero-color-cutout.webp"
                  alt={c("altPortrait")}
                  fill
                  sizes="(min-width: 640px) 112px, 80px"
                  preload
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xs font-bold tracking-wider text-accent sm:text-sm">
                  RETAIL TRAINING / L&amp;D
                </p>
                <h1 className="mt-1 text-[clamp(1.35rem,5vw,3rem)] leading-tight font-extrabold tracking-tight">
                  TONG TAWATCHAI
                </h1>
                <p className="mt-1 text-sm leading-relaxed font-medium text-muted sm:text-base">
                  {c("seeking")}
                </p>
              </div>
            </div>

            <ul className="mt-5 grid gap-4 text-base leading-relaxed text-muted lg:grid-cols-2">
              <li className="border-l-2 border-accent pl-3">
                <strong className="text-ink">{copy("15+ years in luxury retail", "ประสบการณ์ Luxury Retail กว่า 15 ปี")}</strong>
                <span>{copy(", including 10 years with CHANEL (Aug 2016 – Aug 2026).", " รวม 10 ปีที่ CHANEL (ส.ค. 2016 – ส.ค. 2026)")}</span>
              </li>
              <li className="border-l-2 border-accent pl-3">
                <strong className="text-ink">{copy("5 years as officially assigned Assistant Trainer", "Assistant Trainer ที่ได้รับมอบหมายอย่างเป็นทางการ 5 ปี")}</strong>
                <span>{copy(": supported training for about 300 people and coached about 30 across 4 stores.", " สนับสนุนการอบรมประมาณ 300 คน และโค้ชประมาณ 30 คน ใน 4 สาขา")}</span>
              </li>
              <li className="border-l-2 border-accent pl-3 lg:col-span-2">
                <strong className="text-ink">{copy("Real-floor pilot:", "โครงการทดลองหน้าร้าน:")}</strong>
                <span>{copy(" 4 short videos, 8 visual aids and weekly coaching to support N1 skincare conversations.", " วิดีโอสั้น 4 ชิ้น สื่อช่วยจำ 8 ชิ้น และโค้ชรายสัปดาห์เพื่อสนับสนุนการแนะนำผลิตภัณฑ์ N1")}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className="btn btn-primary">{c("email")}</a>
              <a href="/resume.pdf" className="btn btn-outline">{c("resume")}</a>
              <a href={LINKEDIN} className="btn btn-quiet">LinkedIn <ArrowRight aria-hidden="true" className="size-4" /></a>
            </div>
          </div>
        </section>

        <section id="case" className="border-t border-rule py-10 lg:py-12">
          <h2 className="text-2xl leading-snug font-bold lg:text-3xl">{c("thinking")}</h2>
          <p className="mt-2 mb-6 text-base text-muted">{c("thinkingNote")}</p>

          <div className="grid gap-4 md:grid-cols-2">
            <CaseCard
              label={copy("01 · Challenge", "01 · ความท้าทาย")}
              title={copy("Linking skincare to the foundation step", "เชื่อมสกินแคร์กับขั้นตอนลงรองพื้น")}
            >
              <p>{copy("N1 skincare sales were below target. Some beauty advisors assumed makeup customers would not be interested in skincare, so the conversation did not start.", "ยอดขาย N1 ต่ำกว่าเป้าหมาย พนักงานบางส่วนคิดว่าลูกค้าที่สนใจเมคอัพไม่น่าจะสนใจสกินแคร์ จึงไม่ได้เริ่มบทสนทนา")}</p>
              <Point title={c("goal")}><p>{c("goalText")}</p></Point>
            </CaseCard>

            <CaseCard
              label={copy("02 · Learning design", "02 · การออกแบบการเรียนรู้")}
              title={copy("Short materials built for the retail floor", "สื่อการเรียนรู้สั้นสำหรับหน้าร้าน")}
            >
              <ul className="list-disc space-y-1 pl-5">
                {[c("videos"), c("aids"), c("experts")].map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Point title={c("role")}><p>{c("roleText")}</p></Point>
            </CaseCard>

            <CaseCard
              label={copy("03 · Weekly rhythm", "03 · การติดตามรายสัปดาห์")}
              title={c("step3")}
            >
              <Point title={c("sunday")}><p>{c("sundayText")}</p></Point>
              <Point title={c("monday")}><p>{c("mondayText")}</p></Point>
              <Point title={c("week")}><p>{c("weekText")}</p></Point>
            </CaseCard>

            <CaseCard
              label={copy("04 · Honest evaluation", "04 · การประเมินผลตามจริง")}
              title={copy("Observed vs. not measured", "สิ่งที่สังเกตได้และสิ่งที่ยังไม่ได้วัด")}
            >
              <div className="grid gap-3">
                <div className="rounded-lg bg-accent-soft p-4">
                  <h4 className="mb-1 font-semibold text-accent">{c("observed")}</h4>
                  <ul className="list-disc space-y-1 pl-5">
                    {[c("tried"), c("sold"), c("spread")].map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="rounded-lg bg-canvas p-4">
                  <h4 className="mb-1 font-semibold text-ink">{c("unmeasured")}</h4>
                  <ul className="list-disc space-y-1 pl-5">
                    {[c("engagement"), c("retention"), c("sales")].map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </div>
            </CaseCard>
          </div>

          <details className="group mt-5 rounded-xl border border-rule bg-surface px-5 open:border-accent">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 font-bold text-accent [&::-webkit-details-marker]:hidden">
              <span>{c("step1")}</span>
              <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="border-t border-rule pt-4 pb-5">
              <p className="mb-4">{c("scenario")}</p>
              <LessonQuiz lang={lang} />
            </div>
          </details>
        </section>

        <section className="border-t border-rule py-10 lg:py-12">
          <h2 className="mb-5 text-2xl leading-snug font-bold">{c("summary")}</h2>
          <ol className="grid gap-3 lg:grid-cols-3">
            {[c("take1"), c("take2"), c("take3")].map((item, idx) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-rule bg-surface p-4">
                <span className="font-display text-lg font-bold text-accent tabular-nums">0{idx + 1}</span>
                <span className="text-base leading-relaxed text-muted">{item}</span>
              </li>
            ))}
          </ol>

          <div id="work-samples" className="mt-6 rounded-xl border border-rule bg-surface p-5 sm:p-6">
            <h3 className="text-lg font-bold">{copy("Training Evaluation Toolkit", "ชุดเครื่องมือประเมินผลการฝึกอบรม")}</h3>
            <p className="mt-1 text-base text-muted">{copy("View three illustrative English assessment and follow-up sheets in the portfolio.", "ดูตัวอย่างภาษาอังกฤษ 3 แบบ สำหรับประเมินและติดตามผลในพอร์ตโฟลิโอ")}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link href={`/?lang=${lang}#archive`} className="btn btn-primary">{c("allWork")}</Link>
              <Link href={`/?lang=${lang}#evaluation-toolkit`} className="btn btn-outline">{copy("View evaluation sheets", "ดูตัวอย่างแบบประเมิน")}</Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
