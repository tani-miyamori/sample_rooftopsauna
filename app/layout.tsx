import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { AmbientSoundProvider } from "@/components/AmbientSoundProvider";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const notoSerif = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AOKAZE｜都会のルーフトップ・サウナ",
  description:
    "ビルの上、空にいちばん近い森。都会の喧騒を離れ、風に揺れる葉の音とともに、圧倒的な「ととのい」を体験するルーフトップ・サウナ施設。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body>
        <AmbientSoundProvider>{children}</AmbientSoundProvider>
      </body>
    </html>
  );
}
