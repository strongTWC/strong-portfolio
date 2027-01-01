import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LessonQuiz } from "@/components/LessonQuiz";
import { EMAIL, LINKEDIN, hr } from "@/lib/content";
import { t, type Lang } from "@/lib/types";

function Action({
  href,
  primary,
  children,
}: {
  href: string;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`btn text-center text-base ${primary ? "btn-primary" : "btn-outline"}`}
    >
      {children}
    </a>
  );
}

function Lines({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item} className="border-t border-rule py-2.5">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Point({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-4">
      <h4 className="mb-1 font-bold text-accent">{title}</h4>
      {children}
    </div>
  );
}

function Step({
  index,
  title,
  photo,
  children,
}: {
  index: string;
  title: string;
  photo?: { src: string; alt: string };
  children: ReactNode;
}) {
  return (
    <details className="group mb-3 rounded-[6px] border border-rule bg-surface px-4 transition-colors duration-200 open:border-accent hover:border-accent">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-2 text-lg font-bold hover:text-accent [&::-webkit-details-marker]:hidden">
        <span className="rounded-[4px] border border-rule px-2 py-1 font-display text-xs font-bold tabular-nums text-muted">
          {index}
        </span>
        <h3 className="flex-1">{title}</h3>
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-accent text-accent group-open:bg-accent group-open:text-surface">
          <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
        </span>
      </summary>
      <div className={`grid gap-6 border-t border-rule pt-4 pb-6 ${photo ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-10" : ""}`}>
        <div className="min-w-0">{children}</div>
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={1319}
            height={1193}
            sizes="(min-width: 1024px) 400px, (min-width: 520px) 480px, calc(100vw - 40px)"
            className="mx-auto h-auto w-full max-w-[480px]"
          />
        )}
      </div>
    </details>
  );
}

export function HrView({ lang }: { lang: Lang }) {
  const c = (key: keyof typeof hr) => t(hr[key], lang);

  return (
    <main id="main" lang={lang} className="leading-[1.7]">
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
        <section className="pt-6 pb-10 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-x-12 lg:pt-12">
          <div className="flex items-end gap-4 border-b-2 border-ink lg:col-span-2 lg:grid lg:grid-cols-subgrid">
            {/* Circle and cutout share one box so they scale together. */}
            <div className="relative aspect-[568/793] w-[48%] max-w-[230px] shrink-0 lg:order-2 lg:w-full lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute top-[3.4%] left-0 aspect-square w-[90.1%] rounded-full bg-accent"
              />
              <Image
                src="/images/tong-hero-color-cutout.webp"
                alt={c("altPortrait")}
                width={1024}
                height={1504}
                sizes="(min-width: 1024px) 400px, 230px"
                preload
                className="absolute bottom-0 left-[4.93%] h-auto w-[95.07%] max-w-none"
              />
            </div>
            <div className="min-w-0 pb-3 lg:pb-10">
              <p className="font-display text-xs font-bold tracking-[0.08em] whitespace-nowrap text-accent lg:text-xl">
                RETAIL TRAINING / L&amp;D
              </p>
              <h1 className="display-latin mt-2 text-[clamp(2rem,10.4vw,4.5rem)] lg:text-[clamp(5.5rem,11vw,8.5rem)]">
                Tong
                <br />
                Tawatchai
              </h1>
            </div>
          </div>

          <div className="pt-4 lg:pt-8">
            <p className="mb-3 text-xl leading-normal font-bold lg:text-2xl">
              {c("seeking")}
            </p>
            <Lines
              items={[
                c("tenure"),
                c("trainer"),
                c("pilot"),
                c("result"),
              ]}
            />
          </div>
          <div className="mt-4 grid content-start gap-3 lg:mt-8">
            <Action href={`mailto:${EMAIL}`} primary>
              {c("email")}
            </Action>
            <Action href={LINKEDIN}>LinkedIn</Action>
            <Action href="/resume.pdf">{c("resume")}</Action>
          </div>
        </section>

        <section id="case" className="border-t border-rule py-10 lg:py-16">
          <h2 className="text-2xl leading-snug font-bold lg:text-3xl">
            {c("thinking")}
          </h2>
          <p className="mt-1 mb-4 text-sm text-muted">
            {c("thinkingNote")}
          </p>

          <div id="work-samples" className="mb-6 rounded-[6px] border border-rule bg-surface p-4 sm:p-5">
            <h3 className="text-lg font-bold">{lang === "en" ? "Training Evaluation Toolkit" : "\u0e0a\u0e38\u0e14\u0e40\u0e04\u0e23\u0e37\u0e48\u0e2d\u0e07\u0e21\u0e37\u0e2d\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19\u0e1c\u0e25\u0e01\u0e32\u0e23\u0e1d\u0e36\u0e01\u0e2d\u0e1a\u0e23\u0e21"}</h3>
            <p className="mt-1 mb-3 text-sm text-muted">{lang === "en" ? "View three illustrative English assessment and follow-up sheets in the portfolio." : "\u0e14\u0e39\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e20\u0e32\u0e29\u0e32\u0e2d\u0e31\u0e07\u0e01\u0e24\u0e29 3 \u0e41\u0e1a\u0e1a \u0e2a\u0e33\u0e2b\u0e23\u0e31\u0e1a\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19\u0e41\u0e25\u0e30\u0e15\u0e34\u0e14\u0e15\u0e32\u0e21\u0e1c\u0e25\u0e43\u0e19\u0e1e\u0e2d\u0e23\u0e4c\u0e15\u0e42\u0e1f\u0e25\u0e34\u0e42\u0e2d"}</p>
            <Link href={`/?lang=${lang}#evaluation-toolkit`} className="btn btn-outline">{lang === "en" ? "View evaluation sheets" : "\u0e14\u0e39\u0e15\u0e31\u0e27\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e41\u0e1a\u0e1a\u0e1b\u0e23\u0e30\u0e40\u0e21\u0e34\u0e19"}</Link>
          </div>

          <Step
            index="01"
            title={c("step1")}
            photo={{
              src: "/images/tong-seated.webp",
              alt: c("altSeated"),
            }}
          >
            <p className="mb-4">
              {c("scenario")}
            </p>
            <LessonQuiz lang={lang} />
          </Step>

          <Step index="02" title={c("step2")}>
            <Point title={c("goal")}>
              <p>
                {c("goalText")}
              </p>
            </Point>
            <Point title={c("media")}>
              <Lines
                items={[
                  c("videos"),
                  c("aids"),
                  c("experts"),
                ]}
              />
            </Point>
            <Point title={c("role")}>
              <p>
                {c("roleText")}
              </p>
            </Point>
          </Step>

          <Step
            index="03"
            title={c("step3")}
            photo={{
              src: "/images/tong-side.webp",
              alt: c("altSide"),
            }}
          >
            <Point title={c("sunday")}>
              <p>{c("sundayText")}</p>
            </Point>
            <Point title={c("monday")}>
              <p>{c("mondayText")}</p>
            </Point>
            <Point title={c("week")}>
              <p>{c("weekText")}</p>
            </Point>
          </Step>

          <Step index="04" title={c("step4")}>
            <Point title={c("observed")}>
              <Lines
                items={[
                  c("tried"),
                  c("sold"),
                  c("spread"),
                ]}
              />
            </Point>
            <Point title={c("unmeasured")}>
              <Lines
                items={[
                  c("engagement"),
                  c("retention"),
                  c("sales"),
                ]}
              />
            </Point>
          </Step>
        </section>

        <section className="border-t border-rule py-10 lg:py-16">
          <div>
            <h2 className="mb-3 text-2xl leading-snug font-bold lg:text-3xl">
              {c("summary")}
            </h2>
            <Lines
              items={[
                c("take1"),
                c("take2"),
                c("take3"),
              ]}
            />
            <div className="mt-6 lg:max-w-xs">
              <Action href={`/?lang=${lang}#archive`}>{c("allWork")}</Action>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
