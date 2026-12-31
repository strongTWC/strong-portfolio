import { ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { LessonQuiz } from "@/components/LessonQuiz";
import { EMAIL, LINKEDIN } from "@/lib/content";

const FILES = "https://tawatchai-portfolio-nine.vercel.app";

export const metadata: Metadata = {
  title: "Tong Tawatchai · สรุปสำหรับ HR",
  description:
    "สรุปประสบการณ์และงานนำร่องด้านการอบรมค้าปลีกของตอง ธวัชชัย สนใจตำแหน่ง Retail / Product Trainer และ L&D",
};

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
        <span className="font-display text-2xl font-extrabold text-accent">
          {index}
        </span>
        <h3 className="flex-1">{title}</h3>
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-accent text-accent group-open:bg-accent group-open:text-surface">
          <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
        </span>
      </summary>
      <div className="grid gap-6 border-t border-rule pt-4 pb-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-10">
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

export default function HrPage() {
  return (
    <main id="main" lang="th" className="leading-[1.7]">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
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
                alt="ภาพบุคคลของตอง ธวัชชัย"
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
              สนใจตำแหน่ง Retail / Product Trainer และ L&amp;D
            </p>
            <Lines
              items={[
                "ค้าปลีกลักชัวรีกว่า 15 ปี รวม 10 ปีกับ CHANEL (ส.ค. 2016 – ส.ค. 2026)",
                "Assistant Trainer อย่างเป็นทางการ 5 ปี สนับสนุนการอบรมราว 300 คน และโค้ชราว 30 คนใน 4 สาขา",
                "งานนำร่อง: สกินแคร์ N1 ยอดต่ำกว่าเป้า ผมทำสื่อสั้นและทบทวนทุกสัปดาห์",
                "ผล: จากความจำ มีคนลองใช้ประมาณ 5–10 คน บางคนรายงานว่าขายได้ ไม่ได้วัดผลต่อยอดขาย",
              ]}
            />
          </div>
          <div className="mt-4 grid content-start gap-3 lg:mt-8">
            <Action href={`mailto:${EMAIL}`} primary>
              อีเมลหาผม
            </Action>
            <Action href={LINKEDIN}>LinkedIn</Action>
            <Action href={`${FILES}/resume.pdf`}>Resume (PDF)</Action>
          </div>
        </section>

        <section id="case" className="border-t border-rule py-10 lg:py-16">
          <h2 className="text-2xl leading-snug font-bold lg:text-3xl">
            ดูวิธีคิดของผม
          </h2>
          <p className="mt-1 mb-4 text-sm text-muted">
            บทเรียนจากงานจริง: การพัฒนาการขายสกินแคร์ ระยะ 1 เดือน ใน 1 สาขา
          </p>

          <Step
            index="01"
            title="ลองตอบ: ถ้าเป็นคุณ จะทำอย่างไร"
            photo={{
              src: "/images/tong-seated.webp",
              alt: "ตอง ธวัชชัยนั่งเท้าคาง",
            }}
          >
            <p className="mb-4">
              สกินแคร์ N1 ที่เพิ่งออกใหม่ขายต่ำกว่าเป้า
              ที่ปรึกษาความงามบางคนคิดว่าลูกค้าที่มาแต่งหน้าจะไม่สนใจสกินแคร์
              จึงไม่กล้าเริ่มคุย ตอนนี้ลูกค้ากำลังจะลงรองพื้น
            </p>
            <LessonQuiz />
          </Step>

          <Step index="02" title="ออกแบบการเรียนรู้">
            <Point title="เป้าหมาย">
              <p>
                เปิดบทสนทนาสกินแคร์ได้อย่างมั่นใจ โดยเชื่อม N1 Lotion
                เข้ากับการแนะนำรองพื้น
              </p>
            </Point>
            <Point title="สื่อและกิจกรรม">
              <Lines
                items={[
                  "วิดีโอสั้น 4 เรื่อง เรื่องละ 3–4 นาที",
                  "ภาพช่วยจำ 8 ชิ้น",
                  "ปรึกษาผู้เชี่ยวชาญสกินแคร์และทีมอบรม",
                ]}
              />
            </Point>
            <Point title="บทบาทของผม">
              <p>
                เริ่มโครงการ ออกแบบกิจกรรมและวิธีขาย ผลิตวิดีโอเอง
                ประสานงานและติดตามผล โดยมีทีมอื่นให้ข้อมูลและคำปรึกษา
              </p>
            </Point>
          </Step>

          <Step
            index="03"
            title="โค้ชและเช็กความเข้าใจ"
            photo={{
              src: "/images/tong-side.webp",
              alt: "ตอง ธวัชชัยหันข้าง มองกล้อง",
            }}
          >
            <Point title="วันอาทิตย์: ทบทวน">
              <p>ดูว่าใช้เทคนิคกับลูกค้าจริงบ่อยแค่ไหน ติดตรงไหน</p>
            </Point>
            <Point title="วันจันทร์: บรีฟ">
              <p>แบ่งปันประโยคที่ลองแล้ว และเลือกสินค้าที่จะเน้น</p>
            </Point>
            <Point title="ระหว่างสัปดาห์: ฝึกจริง">
              <p>ฝึกกับลูกค้าจริง มีภารกิจรายสัปดาห์</p>
            </Point>
          </Step>

          <Step index="04" title="ผลที่เห็น และสิ่งที่ยังไม่รู้">
            <Point title="สังเกตได้">
              <Lines
                items={[
                  "มีคนลองใช้ประมาณ 5–10 คน (จากความจำ)",
                  "บางคนรายงานว่าขายได้",
                  "เพื่อนร่วมทีมนำวิธีไปใช้กับเซรั่มและครีม",
                ]}
              />
            </Point>
            <Point title="ยังไม่ได้วัด">
              <Lines
                items={[
                  "อัตราการมีส่วนร่วม",
                  "การคงอยู่ของพฤติกรรม",
                  "ผลต่อยอดขาย",
                ]}
              />
            </Point>
            <p className="mt-5 mb-3 text-sm text-muted">
              ตัวอย่างชิ้นงาน (จัดทำย้อนหลังเพื่อพอร์ต
              ไม่ใช่สื่อที่ใช้อบรมจริง)
            </p>
            <div className="grid gap-3">
              <Action
                href={`${FILES}/work-samples/skincare-30-minute-lesson-plan-v3.pdf`}
              >
                แผนการสอน 30 นาที (PDF)
              </Action>
              <Action
                href={`${FILES}/work-samples/skincare-floor-coaching-guide-v3.pdf`}
              >
                คู่มือโค้ชหน้างาน (PDF)
              </Action>
            </div>
          </Step>
        </section>

        <section className="grid gap-6 border-t border-rule py-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center lg:gap-12 lg:py-16">
          <div>
            <h2 className="mb-3 text-2xl leading-snug font-bold lg:text-3xl">
              สรุป 3 ข้อ
            </h2>
            <Lines
              items={[
                "เริ่มจากจังหวะที่ลูกค้าสนใจอยู่แล้ว",
                "สื่อสั้นใช้หน้างานได้ แล้วทบทวนทุกสัปดาห์",
                "บอกให้ชัดว่าอะไรวัดได้ อะไรยังไม่ได้วัด",
              ]}
            />
            <div className="mt-6 lg:max-w-xs">
              <Action href="/?lang=th#archive">ดูผลงานทั้งหมด</Action>
            </div>
          </div>
          <Image
            src="/images/tong-full.webp"
            alt="ภาพเต็มตัวของตอง ธวัชชัย"
            width={1024}
            height={1536}
            sizes="(min-width: 1024px) 400px, 240px"
            className="mx-auto h-auto w-60 lg:w-full"
          />
        </section>
      </div>
    </main>
  );
}
