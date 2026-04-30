import type { Metadata } from "next";
import "./globals.css";
import "@/styles/App.css";

export const metadata: Metadata = {
  title: "研究室 出欠管理",
  description: "研究室メンバーの在室状態を管理するアプリ",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
