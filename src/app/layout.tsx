import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BARUNN WIKI - 바른컴퍼니 사내 위키",
  description: "바른컴퍼니의 모든 임직원이 회사 생활을 하며 참고할 수 있는 생활 가이드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
