"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "목록" },
  { href: "/ranking", label: "랭킹" },
  { href: "/agencies", label: "기관별" },
];

export default function NavTabs() {
  const pathname = usePathname();
  return (
    <nav aria-label="주요 화면" className="mb-6 flex gap-1 border-b border-line">
      {TABS.map((t) => {
        const active = pathname === t.href;
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`-mb-px inline-flex min-h-11 items-center border-b-2 px-4 text-[15px] transition-colors duration-150 ease-out ${
              active
                ? "border-ink font-bold text-ink"
                : "border-transparent font-medium text-subtle hover:border-line hover:text-ink"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
