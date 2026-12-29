"use client";

import { useState } from "react";

const options = [
  { key: "A", text: "รอให้แต่งหน้าเสร็จ แล้วค่อยชวนดูสกินแคร์" },
  { key: "B", text: "แนะนำ N1 Lotion ไปพร้อมกับขั้นตอนลงรองพื้น" },
  { key: "C", text: "เริ่มจาก Eye Cream เพราะเป็นตัวที่ขายได้น้อยที่สุด" },
];

export function LessonQuiz() {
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
            className="flex min-h-14 items-center gap-3 rounded-[6px] border border-ink/25 bg-surface px-3.5 py-2.5 text-left font-medium hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
          >
            <span className="font-display text-2xl font-extrabold text-accent">
              {key}
            </span>
            {text}
          </button>
        ))}
      </div>
      <div role="status">
        {picked && (
          <div className="mt-2.5 rounded-[6px] border border-accent bg-surface p-3.5">
            <p className="font-bold">ในงานจริงผมเลือกข้อ B</p>
            <p className="mt-2">
              ผมเริ่มจาก N1 Lotion โดยแสดงวิธีแนะนำคู่กับรองพื้น ข้อ A และ C
              เป็นตัวเลือกให้คิดตาม ไม่ได้ทดลองเปรียบเทียบจริง
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
