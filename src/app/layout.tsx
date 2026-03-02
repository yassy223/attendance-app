import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "出欠管理アプリ",
  description: "学校の出欠管理を簡単に行えるアプリケーション",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="border-b border-card-border bg-card-bg">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold text-primary">
              出欠管理アプリ
            </Link>
            <div className="flex gap-4 text-sm font-medium">
              <Link
                href="/"
                className="text-muted transition-colors hover:text-foreground"
              >
                出欠入力
              </Link>
              <Link
                href="/chart"
                className="text-muted transition-colors hover:text-foreground"
              >
                推移グラフ
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
