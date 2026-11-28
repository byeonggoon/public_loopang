import { RecordQuery } from "@/lib/records";

function buildHref(params: RecordQuery, page: number): string {
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.type) sp.set("type", params.type);
  if (params.region) sp.set("region", params.region);
  if (params.from) sp.set("from", params.from);
  if (params.to) sp.set("to", params.to);
  if (params.sort) sp.set("sort", params.sort);
  sp.set("page", String(page));
  return `/?${sp.toString()}`;
}

export default function Pagination({
  params,
  page,
  totalPages,
}: {
  params: RecordQuery;
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;
  const linkCls =
    "inline-flex min-h-11 items-center gap-1 rounded-lg border border-line bg-surface px-4 text-[14.5px] font-medium text-ink transition-[background-color,transform] duration-150 ease-out hover:bg-sunken motion-safe:active:scale-[0.97]";
  const disabledCls = "pointer-events-none opacity-40";
  const prevOff = page <= 1;
  const nextOff = page >= totalPages;

  return (
    <nav aria-label="페이지" className="mt-10 flex items-center justify-center gap-4">
      <a
        href={buildHref(params, page - 1)}
        aria-disabled={prevOff || undefined}
        tabIndex={prevOff ? -1 : undefined}
        className={`${linkCls} ${prevOff ? disabledCls : ""}`}
      >
        이전
      </a>
      <span className="num text-[14px] text-muted" aria-current="page">
        <span className="font-semibold text-ink">{page}</span> / {totalPages}
      </span>
      <a
        href={buildHref(params, page + 1)}
        aria-disabled={nextOff || undefined}
        tabIndex={nextOff ? -1 : undefined}
        className={`${linkCls} ${nextOff ? disabledCls : ""}`}
      >
        다음
      </a>
    </nav>
  );
}
