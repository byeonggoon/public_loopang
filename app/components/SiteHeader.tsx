import Link from "next/link";
import NavTabs from "./NavTabs";

// 모든 페이지 상단에 고정되는 공통 헤더 (로고·제목·태그라인·고지·탭).
export default function SiteHeader() {
  return (
    <>
      <header className="mb-5">
        <Link href="/" className="group inline-flex items-center gap-3 rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/monkey.png"
            alt=""
            width={56}
            height={56}
            className="monkey-logo pixelated h-12 w-12 shrink-0 select-none drop-shadow-sm sm:h-14 sm:w-14"
          />
          <h1 className="text-balance text-[1.625rem] font-extrabold leading-[1.15] tracking-[-0.03em] sm:text-[2.125rem]">
            해외출장 월급루팡 모니터링
          </h1>
        </Link>
        <p className="mt-3 max-w-[38rem] text-[15px] leading-relaxed text-muted">
          해외 나가서 일은 제대로 했을까? 공무원·지방의원 국외출장·연수 기록을 한곳에서 검색·열람합니다.
        </p>
      </header>

      <p className="mb-6 max-w-[42rem] border-l-2 border-line pl-3 text-[13px] leading-relaxed text-subtle">
        공개된 정부 보고서와 언론 보도를 사실 그대로 모은 아카이브입니다. 특정인에 대한 가치판단을
        담지 않으며, 모든 항목은 원문 링크로 출처를 확인할 수 있습니다.
      </p>

      <NavTabs />
    </>
  );
}
