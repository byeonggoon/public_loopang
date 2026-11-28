import { REGIONS } from "@/lib/types";
import { RecordQuery } from "@/lib/records";
import FancySelect from "./FancySelect";
import FancyDate from "./FancyDate";

const TYPE_OPTIONS = [
  { value: "gov_report", label: "정부보고서" },
  { value: "news", label: "뉴스" },
  { value: "all", label: "전체" },
];
const REGION_OPTIONS = [
  { value: "", label: "전체" },
  ...REGIONS.map((r) => ({ value: r, label: r })),
];
const SORT_OPTIONS = [
  { value: "latest", label: "최신순" },
  { value: "oldest", label: "오래된순" },
  { value: "cost", label: "비용 높은순" },
];

// 네이티브 GET 폼 — 제출 시 URL 쿼리스트링이 갱신되고 서버에서 재조회된다.
// 커스텀 드롭다운은 <button>이라 <label for>가 안 붙으므로 id 로 이름을 연결한다.
function Labeled({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div role="group" aria-labelledby={id}>
      <span id={id} className="mb-1.5 block text-[12.5px] font-medium text-muted">
        {label}
      </span>
      {children}
    </div>
  );
}

export default function Toolbar({ params }: { params: RecordQuery }) {
  return (
    <form
      method="get"
      role="search"
      className="mb-6 rounded-2xl border border-line bg-surface p-4 sm:p-5"
    >
      {/* 검색 라인 */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-subtle"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            name="q"
            defaultValue={params.q ?? ""}
            aria-label="검색어"
            autoComplete="off"
            enterKeyHint="search"
            placeholder="제목·요약·기관으로 검색 (예: 외유, 몰디브, 시의회…)"
            className="h-12 w-full rounded-xl border border-line bg-paper pl-11 pr-4 text-base text-ink transition-[border-color,box-shadow] duration-150 ease-out placeholder:text-subtle hover:border-subtle/60 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/25 focus-visible:outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-ink px-6 text-[15px] font-semibold text-paper transition-[transform,opacity] duration-150 ease-out hover:opacity-90 motion-safe:active:scale-[0.97] sm:flex-none"
          >
            검색
          </button>
          <a
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-line px-4 text-[15px] text-muted transition-[transform,background-color,color] duration-150 ease-out hover:bg-sunken hover:text-ink motion-safe:active:scale-[0.97]"
          >
            초기화
          </a>
        </div>
      </div>

      {/* 필터 라인 */}
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 sm:grid-cols-5">
        <Labeled id="f-type" label="소스">
          <FancySelect name="type" defaultValue={params.type ?? ""} options={TYPE_OPTIONS} />
        </Labeled>
        <Labeled id="f-region" label="지역">
          <FancySelect name="region" defaultValue={params.region ?? ""} options={REGION_OPTIONS} />
        </Labeled>
        <Labeled id="f-from" label="시작일">
          <FancyDate name="from" defaultValue={params.from ?? ""} />
        </Labeled>
        <Labeled id="f-to" label="종료일">
          <FancyDate name="to" defaultValue={params.to ?? ""} />
        </Labeled>
        <div className="col-span-2 sm:col-span-1">
          <Labeled id="f-sort" label="정렬">
            <FancySelect name="sort" defaultValue={params.sort ?? "latest"} options={SORT_OPTIONS} />
          </Labeled>
        </div>
      </div>
    </form>
  );
}
