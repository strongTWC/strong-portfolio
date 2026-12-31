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
            className="flex min-h-14 items-center gap-3 rounded-[6px] border border-rule bg-canvas px-3.5 py-2.5 text-left font-medium transition-all duration-150 hover:border-accent active:scale-[0.99] aria-pressed:border-accent aria-pressed:bg-accent-soft"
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
          <div className="mt-2.5 rounded-[6px] border border-accent bg-canvas p-3.5">
            <p className="font-bold">ในงานจริงผมเลือกข้อ B</p>
            <p className="mt-2">
              ทีมไม่มั่นใจขายสกินแคร์ บางคนเริ่มจากตัวราคาแพง
              พอผิดหวังบ่อยก็ไม่อยากขาย ผมจึงเริ่มจาก N1 Lotion คู่กับรองพื้น
              เพราะผมมองว่าใช้ง่าย จำจุดขายง่าย ราคาเข้าถึงง่าย
              และลูกค้าเห็นความต่างได้ตอนลงรองพื้น
              ให้ทีมมั่นใจจากของง่ายก่อน
            </p>
            <p className="mt-2 text-sm text-muted">
              ข้อ A และ C เป็นตัวเลือกให้คิดตาม ไม่ได้ทดลองเปรียบเทียบจริง
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
