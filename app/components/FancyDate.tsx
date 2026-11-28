"use client";

import { useEffect, useRef, useState } from "react";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}
function toISO(y: number, m: number, d: number): string {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

// 네이티브 date input 대신 직접 그리는 달력 — 선택값은 hidden input 으로 폼(GET) 제출.
export default function FancyDate({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue: string;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue); // "YYYY-MM-DD" | ""
  const [view, setView] = useState(() => {
    const base = defaultValue ? new Date(defaultValue + "T00:00:00") : new Date();
    return { y: base.getFullYear(), m: base.getMonth() };
  });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const startDow = new Date(view.y, view.m, 1).getDay();
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array<null>(startDow).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const todayISO = toISO(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

  function shiftMonth(delta: number) {
    setView((v) => {
      const d = new Date(v.y, v.m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
  }

  return (
    <div className="relative" ref={ref}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`flex h-11 w-full items-center justify-between rounded-lg border bg-paper px-3 text-[14.5px] transition-[border-color,transform] duration-150 ease-out hover:border-subtle/60 motion-safe:active:scale-[0.98] ${
          open ? "border-accent" : "border-line"
        }`}
      >
        <span className={value ? "num font-medium text-ink" : "text-subtle"}>
          {value || "날짜 선택"}
        </span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="h-4 w-4 text-subtle">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="날짜 선택"
          className="pop-in absolute z-30 mt-1.5 w-72 rounded-xl border border-line bg-surface p-3 shadow-[0_12px_32px_-8px_rgb(20_33_61/0.25)]"
        >
          {/* 월 이동 헤더 */}
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-md text-muted transition-[background-color,transform] duration-100 hover:bg-sunken hover:text-ink motion-safe:active:scale-[0.94]"
              aria-label="이전 달"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="h-4 w-4">
                <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="num text-[14.5px] font-bold" aria-live="polite">{view.y}년 {view.m + 1}월</span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              className="flex h-9 w-9 items-center justify-center rounded-md text-muted transition-[background-color,transform] duration-100 hover:bg-sunken hover:text-ink motion-safe:active:scale-[0.94]"
              aria-label="다음 달"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="h-4 w-4">
                <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* 요일 */}
          <div className="grid grid-cols-7 gap-0.5 text-center text-xs">
            {WEEKDAYS.map((w, i) => (
              <div key={w} aria-hidden="true" className={`py-1 font-medium ${i === 0 ? "text-seal" : i === 6 ? "text-accent" : "text-subtle"}`}>
                {w}
              </div>
            ))}
            {/* 날짜 */}
            {cells.map((day, idx) => {
              if (day === null) return <div key={`b${idx}`} />;
              const iso = toISO(view.y, view.m, day);
              const selected = iso === value;
              const isToday = iso === todayISO;
              return (
                <button
                  key={iso}
                  type="button"
                  aria-label={`${view.y}년 ${view.m + 1}월 ${day}일`}
                  aria-pressed={selected}
                  onClick={() => {
                    setValue(iso);
                    setOpen(false);
                  }}
                  className={`num flex h-9 items-center justify-center rounded-md text-[14px] transition-[background-color,transform] duration-100 motion-safe:active:scale-[0.92] ${
                    selected
                      ? "bg-accent font-semibold text-accent-ink"
                      : isToday
                        ? "font-semibold text-accent ring-1 ring-inset ring-accent/40 hover:bg-sunken"
                        : "text-ink hover:bg-sunken"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* 지우기 */}
          <div className="mt-2 flex justify-end border-t border-line pt-2">
            <button
              type="button"
              onClick={() => {
                setValue("");
                setOpen(false);
              }}
              className="min-h-9 rounded-md px-3 text-[13px] text-muted transition-colors duration-100 hover:bg-sunken hover:text-ink"
            >
              지우기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
