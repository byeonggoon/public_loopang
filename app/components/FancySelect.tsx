"use client";

import { useEffect, useRef, useState } from "react";

export interface Option {
  value: string;
  label: string;
}

// 네이티브 select 대신 직접 그리는 드롭다운 — 열렸을 때 스타일을 완전히 제어.
// 선택값은 hidden input 으로 폼(GET)에 함께 제출된다.
export default function FancySelect({
  name,
  defaultValue,
  options,
}: {
  name: string;
  defaultValue: string;
  options: Option[];
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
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

  const selected = options.find((o) => o.value === value) ?? options[0];

  return (
    <div className="relative" ref={ref}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex h-11 w-full items-center justify-between rounded-lg border bg-paper px-3 text-[14.5px] font-medium text-ink transition-[border-color,background-color,transform] duration-150 ease-out hover:border-subtle/60 motion-safe:active:scale-[0.98] ${
          open ? "border-accent" : "border-line"
        }`}
      >
        <span className="truncate">{selected?.label}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
          className={`ml-1 h-4 w-4 shrink-0 text-subtle transition-transform duration-200 ease-out ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="pop-in absolute z-30 mt-1.5 max-h-64 w-full overflow-auto overscroll-contain rounded-xl border border-line bg-surface p-1 shadow-[0_12px_32px_-8px_rgb(20_33_61/0.25)]"
        >
          {options.map((o) => {
            const active = o.value === value;
            return (
              <li key={o.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setValue(o.value);
                    setOpen(false);
                  }}
                  className={`flex min-h-10 w-full items-center justify-between rounded-lg px-3 text-[14.5px] transition-colors duration-100 ${
                    active ? "bg-accent/10 font-semibold text-accent" : "text-ink hover:bg-sunken"
                  }`}
                >
                  <span className="truncate">{o.label}</span>
                  {active && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                      className="ml-2 h-4 w-4 shrink-0"
                    >
                      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
