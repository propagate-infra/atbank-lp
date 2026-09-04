import type { Metadata } from "next";
import { Noto_Sans_JP, Oswald } from "next/font/google";
import "./globals.css";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-jp",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "AT BANK株式会社｜国産素材にこだわった高品質プロテインゼリー・サプリメント",
  description:
    "AT BANK株式会社は、国産素材と国内製造にこだわり、高品質なプロテインゼリー「FEMLIT」やフェムケアサプリメント「QOFELIA」を提供。美と健康を支える安心の日本製をお届けします。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={`${notoSansJp.variable} ${oswald.variable}`}>{children}</body>
    </html>
  );
}
