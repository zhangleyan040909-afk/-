import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "听见锦纹里的风雨桥｜广西非遗文化声景",
  description:
    "沿壮锦图案、侗族大歌、风雨桥与广西山水，走进一幅可听、可看、可探索的广西非遗声景。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "听见锦纹里的风雨桥｜广西非遗文化声景",
    description: "锦纹里藏着山河，风雨桥收住歌声。沿歌声、木构与纹样走进广西非遗。",
    images: ["/soundscape-timber-merge.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
