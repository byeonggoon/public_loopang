import { costPerPerson, fetchGovRecords, tripDays } from "@/lib/stats";
import { RecordRow } from "@/lib/types";

export const dynamic = "force-dynamic";

interface RankItem {
  url: string;
  title: string;
  sub: string;
  value: string;
}

function RankSection({
  title,
  desc,
  items,
}: {
  title: string;
  desc: string;
  items: RankItem[];
}) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <h3 className="text-[16px] font-bold tracking-[-0.01em]">{title}</h3>
      <p className="mb-3 mt-0.5 text-[13px] text-subtle">{desc}</p>
      {items.length === 0 ? (
        <p className="py-6 text-center text-[14px] text-muted">집계할 공개 자료가 아직 없습니다.</p>
      ) : (
        <ol className="divide-y divide-line/70">
          {items.map((it, i) => (
            <li key={it.url} className="flex items-start gap-3 py-2.5">
              <span
                className={`num w-6 shrink-0 pt-px text-right text-[15px] ${
                  i < 3 ? "font-extrabold text-ink" : "font-medium text-subtle"
                }`}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <a
                  href={it.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="line-clamp-2 text-[14.5px] font-medium leading-snug decoration-accent/50 decoration-2 underline-offset-4 hover:text-accent hover:underline"
                >
                  {it.title}
                </a>
                <span className="mt-0.5 block truncate text-[12.5px] text-subtle">{it.sub}</span>
              </div>
              <span
                className={`num shrink-0 pt-px text-right text-[15px] font-bold ${
                  it.value.startsWith("₩") ? "text-seal" : "text-ink"
                }`}
              >
                {it.value}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

const won = (n: number) => `₩${n.toLocaleString()}`;
const sub = (r: RecordRow) => [r.agency, r.countries].filter(Boolean).join(" · ");

export default async function RankingPage() {
  const rows = await fetchGovRecords();

  const byCost: RankItem[] = rows
    .filter((r) => r.cost_total && r.cost_total > 0)
    .sort((a, b) => (b.cost_total ?? 0) - (a.cost_total ?? 0))
    .slice(0, 10)
    .map((r) => ({ url: r.url, title: r.title, sub: sub(r), value: won(r.cost_total!) }));

  const byPeople: RankItem[] = rows
    .filter((r) => r.people_count)
    .sort((a, b) => (b.people_count ?? 0) - (a.people_count ?? 0))
    .slice(0, 10)
    .map((r) => ({ url: r.url, title: r.title, sub: sub(r), value: `${r.people_count}명` }));

  const byDays: RankItem[] = rows
    .map((r) => ({ r, d: tripDays(r) }))
    .filter((x) => x.d)
    .sort((a, b) => (b.d ?? 0) - (a.d ?? 0))
    .slice(0, 10)
    .map(({ r, d }) => ({ url: r.url, title: r.title, sub: sub(r), value: `${d}일` }));

  const byPerPerson: RankItem[] = rows
    .map((r) => ({ r, v: costPerPerson(r) }))
    .filter((x) => x.v)
    .sort((a, b) => (b.v ?? 0) - (a.v ?? 0))
    .slice(0, 10)
    .map(({ r, v }) => ({ url: r.url, title: r.title, sub: sub(r), value: won(v!) }));

  return (
    <>
      <h2 className="text-[1.375rem] font-extrabold tracking-[-0.02em]">월급루팡 랭킹</h2>
      <p className="mb-5 mt-1.5 max-w-[42rem] text-[14px] leading-relaxed text-muted">
        공개된 정부 출장보고서(BTIS·NABO·선관위·방통위) 기준. 비용·인원·기간이 공개된 건만 집계됩니다.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <RankSection title="최고 비용 출장" desc="총여비가 가장 큰 출장" items={byCost} />
        <RankSection title="1인당 비용" desc="총여비 ÷ 인원" items={byPerPerson} />
        <RankSection title="최다 인원 단체출장" desc="출장 인원이 가장 많은 건" items={byPeople} />
        <RankSection title="최장기간 출장" desc="출장 일수가 가장 긴 건" items={byDays} />
      </div>
    </>
  );
}
