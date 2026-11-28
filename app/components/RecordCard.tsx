import { RecordRow } from "@/lib/types";

function formatDate(value: string | null): string {
  if (!value) return "";
  return value.slice(0, 10);
}

function tripPeriod(row: RecordRow): string {
  let period = "";
  if (row.trip_start) {
    period = formatDate(row.trip_start);
    if (row.trip_end) {
      period += ` ~ ${formatDate(row.trip_end)}`;
      const days =
        Math.round(
          (new Date(row.trip_end).getTime() - new Date(row.trip_start).getTime()) / 86_400_000,
        ) + 1; // 시작·종료일 포함
      if (days > 0) period += ` (${days}일)`;
    }
  }
  return period;
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <dt className="text-[12px] text-subtle">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

// 정부보고서에만 정보 줄 표시 (뉴스는 제외)
function TripFacts({ row }: { row: RecordRow }) {
  if (row.source_type !== "gov_report") return null;
  const period = tripPeriod(row);
  if (row.people_count == null && !row.countries && !period) return null;

  return (
    <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13.5px]">
      {row.people_count != null && (
        <Fact label="인원">
          <span className="num">{row.people_count}명</span>
        </Fact>
      )}
      {row.countries && <Fact label="방문국">{row.countries}</Fact>}
      {period && (
        <Fact label="기간">
          <span className="num">{period}</span>
        </Fact>
      )}
    </dl>
  );
}

// 금액 장부 칸 — 카드 오른쪽(모바일은 아래)에 금액을 세운다.
function CostLedger({ row }: { row: RecordRow }) {
  if (row.source_type !== "gov_report") return null;

  const perPerson =
    row.cost_total != null && row.cost_total > 0 && row.people_count
      ? Math.round(row.cost_total / row.people_count)
      : null;

  return (
    <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-line pt-3 sm:min-w-[11rem] sm:flex-col sm:items-end sm:justify-start sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
      <span className="text-[12px] text-subtle">총여비</span>
      {row.cost_total == null ? (
        <span className="text-[15px] font-medium text-subtle">미공개</span>
      ) : row.cost_total === 0 ? (
        <span className="num text-[15px] font-semibold text-ok">₩0 지출 없음</span>
      ) : (
        <span className="text-right">
          <span className="num block text-[1.375rem] font-bold leading-tight tracking-[-0.02em] text-seal">
            ₩{row.cost_total.toLocaleString()}
          </span>
          {perPerson != null && (
            <span className="num block text-[12.5px] text-muted">
              1인당 ₩{perPerson.toLocaleString()}
            </span>
          )}
        </span>
      )}
    </div>
  );
}

export default function RecordCard({ row }: { row: RecordRow }) {
  const isNews = row.source_type === "news";
  return (
    <article className="group relative grid gap-4 rounded-xl border border-line bg-surface p-4 transition-colors duration-150 ease-out hover:border-subtle/50 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-5">
      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-subtle">
          <span
            className={`rounded-md px-1.5 py-0.5 text-[12px] font-semibold ${
              isNews ? "bg-accent/10 text-accent" : "bg-ok-wash text-ok"
            }`}
          >
            {isNews ? "뉴스" : "정부보고서"}
          </span>
          <span className="font-medium text-muted">{row.source_name}</span>
          {row.published_at && <span className="num">{formatDate(row.published_at)}</span>}
          {row.region && <span>{row.region}</span>}
        </div>

        <h2 className="text-balance text-[17px] font-bold leading-snug tracking-[-0.01em]">
          <a
            href={row.url}
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-accent/50 decoration-2 underline-offset-4 hover:text-accent hover:underline"
          >
            {row.title}
          </a>
        </h2>

        {row.agency && <p className="mt-1 text-[14px] font-medium text-muted">{row.agency}</p>}
        {row.summary && (
          <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-muted">{row.summary}</p>
        )}

        <TripFacts row={row} />

        {row.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="태그">
            {row.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-2 py-0.5 text-[12px] text-muted"
              >
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <CostLedger row={row} />
    </article>
  );
}
