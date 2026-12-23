import type { Metadata } from "next";
import localFont from "next/font/local";
import { resume } from "@/lib/data/resume";
import "./globals.css";

// 가변 폰트는 Chromium이 PDF에 Type3 글꼴로 넣어 용량이 커지므로, 사용하는 굵기의 정적 부분 집합 폰트를 쓴다.
// 부분 집합에 없는 글자는 대체 글꼴로 표시되므로 내용에 새 글자를 넣으면 포함 여부를 확인해야 한다.
const pretendard = localFont({
  src: [
    { path: "../node_modules/pretendard/dist/web/static/woff2-subset/Pretendard-Regular.subset.woff2", weight: "400" },
    { path: "../node_modules/pretendard/dist/web/static/woff2-subset/Pretendard-Medium.subset.woff2", weight: "500" },
    { path: "../node_modules/pretendard/dist/web/static/woff2-subset/Pretendard-SemiBold.subset.woff2", weight: "600" },
    { path: "../node_modules/pretendard/dist/web/static/woff2-subset/Pretendard-Bold.subset.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-pretendard",
})

const { profile } = resume;

export const metadata: Metadata = {
  metadataBase: new URL("https://resume.d3h1.com"),
  title: {
    default: `${profile.name} | ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.summary,
  openGraph: {
    title: `${profile.name} | ${profile.title}`,
    description: profile.summary,
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.title}`,
    description: profile.summary,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
