"use client";

import { useState } from "react";
import { AgencyStat } from "@/lib/stats";

type SortKey = "agency" | "count" | "totalCost" | "avgPerPerson" | "undisclosedRate";
type Dir = "asc" | "desc";

const COLUMNS: { key: SortKey; label: string; align: "left" | "right" }[] = [
  { key: "agency", label: "기관", align: "left" },
  { key: "count", label: "건수", align: "right" },
  { key: "totalCost", label: "공개 비용 합계", align: "right" },
  { key: "avgPerPerson", label: "1인당 평균", align: "right" },
  { key: "undisclosedRate", label: "비용 미공개", align: "right" },
];

const won = (n: number) => `₩${n.toLocaleString()}`;

function sortStats(stats: AgencyStat[], key: SortKey, dir: Dir): AgencyStat[] {
  const sign = dir === "asc" ? 1 : -1;
  return [...stats].sort((a, b) => {
    if (key === "agency") return sign * a.agency.localeCompare(b.agency, "ko");
    const av = key === "avgPerPerson" ? a.avgPerPerson ?? -1 : a[key];
    const bv = key === "avgPerPerson" ? b.avgPerPerson ?? -1 : b[key];
    return sign * ((av as number) - (bv as number));
  });
}

export default function AgenciesTable({ stats }: { stats: AgencyStat[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("totalCost");
  const [dir, setDir] = useState<Dir>("desc");

  function onSort(key: SortKey) {
    if (key === sortKey) {
      setDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setDir(key === "agency" ? "asc" : "desc");
    }
  }

  const rows = sortStats(stats, sortKey, dir);

  return (
    <>
    <p className="mb-2 text-[13px] text-subtle sm:hidden">표를 좌우로 넘겨 비용·미공개율을 보세요 →</p>
    <div className="overflow-x-auto overscroll-x-contain rounded-2xl border border-line bg-surface">
      <table className="w-full min-w-[640px] whitespace-nowrap text-[14px]">
        <caption className="sr-only">기관별 해외출장 건수·비용 집계 (헤더 버튼으로 정렬)</caption>
        <thead className="border-b border-line bg-sunken text-[12.5px] text-muted">
          <tr>
            {COLUMNS.map((c) => (
              <th
                key={c.key}
                scope="col"
                aria-sort={sortKey === c.key ? (dir === "asc" ? "ascending" : "descending") : "none"}
                className={`px-2 py-1 font-medium ${c.align === "right" ? "text-right" : "text-left"}`}
              >
                <button
                  type="button"
                  onClick={() => onSort(c.key)}
                  className={`inline-flex min-h-10 items-center gap-1 rounded-md px-1.5 transition-colors duration-150 hover:bg-paper hover:text-ink ${
                    sortKey === c.key ? "font-semibold text-ink" : ""
                  } ${c.align === "right" ? "flex-row-reverse" : ""}`}
                >
                  {c.label}
                  <span aria-hidden="true" className="text-[10px]">
                    {sortKey === c.key ? (dir === "asc" ? "▲" : "▼") : "↕"}
                  </span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line/70">
          {rows.map((s, i) => (
            <tr key={s.agency} className="transition-colors duration-100 hover:bg-sunken/60">
              <td className="px-3 py-2.5 font-medium">
                <span className="num mr-2.5 inline-block w-5 text-right text-[12.5px] font-semibold text-subtle">{i + 1}</span>
                {s.agency}
              </td>
              <td className="num px-3 py-2.5 text-right text-muted">{s.count}건</td>
              <td className="num px-3 py-2.5 text-right font-bold text-seal">
                {s.totalCost > 0 ? won(s.totalCost) : "—"}
              </td>
              <td className="num px-3 py-2.5 text-right text-ink">
                {s.avgPerPerson ? won(s.avgPerPerson) : "—"}
              </td>
              <td className="num px-3 py-2.5 text-right">
                <span className={s.undisclosedRate >= 50 ? "font-semibold text-warn" : "text-subtle"}>
                  {s.undisclosed}건 ({s.undisclosedRate}%)
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}
