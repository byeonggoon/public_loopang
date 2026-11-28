import Pagination from "./components/Pagination";
import RecordCard from "./components/RecordCard";
import Toolbar from "./components/Toolbar";
import { queryRecords, RecordQuery } from "@/lib/records";

export const dynamic = "force-dynamic";

type SearchParams = { [key: string]: string | string[] | undefined };

function pick(sp: SearchParams, key: string): string | undefined {
  const v = sp[key];
  return Array.isArray(v) ? v[0] : v;
}

export default async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params: RecordQuery = {
    q: pick(searchParams, "q"),
    type: pick(searchParams, "type") ?? "gov_report", // 기본은 정부보고서(1차자료), 뉴스는 보조
    region: pick(searchParams, "region"),
    from: pick(searchParams, "from"),
    to: pick(searchParams, "to"),
    sort: pick(searchParams, "sort") ?? "latest",
    page: Number(pick(searchParams, "page") ?? "1") || 1,
  };

  const result = await queryRecords(params);
  const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));

  return (
    <>
      <Toolbar params={params} />

      {result.error && (
        <div role="alert" className="rounded-xl border border-seal/30 bg-seal-wash p-4 text-[14px] leading-relaxed text-seal">
          데이터를 불러오지 못했습니다: {result.error}
          <span className="mt-1 block text-muted">잠시 뒤 새로고침해 보세요.</span>
        </div>
      )}

      {!result.error && (
        <>
          <p className="mb-3 text-[14px] text-muted" aria-live="polite">
            총 <span className="num font-semibold text-ink">{result.total.toLocaleString()}</span>건
          </p>
          {result.rows.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line px-4 py-14 text-center">
              <p className="text-[15px] font-semibold text-ink">조건에 맞는 기록이 없습니다.</p>
              <p className="mt-1 text-[14px] text-muted">
                검색어를 줄이거나 소스를 &lsquo;전체&rsquo;로 바꿔 보세요.{" "}
                <a href="/" className="font-medium text-accent underline underline-offset-4">
                  조건 초기화
                </a>
              </p>
            </div>
          ) : (
            <div className="grid gap-3">
              {result.rows.map((row) => (
                <RecordCard key={row.id} row={row} />
              ))}
            </div>
          )}
          <Pagination params={params} page={result.page} totalPages={totalPages} />
        </>
      )}
    </>
  );
}
