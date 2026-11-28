import type { Config } from "tailwindcss";

// 색은 app/globals.css 의 CSS 변수(RGB 채널)에서 온다 — 라이트/다크 값은 거기서만 바꾼다.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: token("paper"),
        foreground: token("ink"),
        paper: token("paper"), // 페이지 바탕 (공문서 종이)
        surface: token("surface"), // 카드·입력 바탕
        sunken: token("sunken"), // 표 머리·호버 바탕
        ink: token("ink"), // 본문 (결재 남색 잉크)
        muted: token("muted"), // 보조 텍스트 (AA 4.5:1 이상)
        subtle: token("subtle"), // 메타 텍스트 (AA 4.5:1 이상)
        line: token("line"), // 테두리·구분선
        accent: token("accent"), // 링크·주요 버튼·포커스
        "accent-ink": token("accent-ink"), // accent 위 글자
        seal: token("seal"), // 금액 (인주색) — 돈에만 쓴다
        "seal-wash": token("seal-wash"),
        ok: token("ok"),
        "ok-wash": token("ok-wash"),
        warn: token("warn"),
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "Malgun Gothic",
          "sans-serif",
        ],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
    },
  },
  // 터치 기기에서 탭 후 호버 스타일이 남지 않게 (hover: hover) 에서만 hover: 적용
  future: { hoverOnlyWhenSupported: true },
  plugins: [],
};
export default config;
