import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "听见八桂｜广西非遗文化声景",
  description:
    "以壮锦图案、侗族大歌、侗族建筑与广西山水为线索，走进一幅可听、可看、可探索的八桂非遗声景。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "听见八桂｜广西非遗文化声景",
    description: "山有回声，锦有经纬。沿着歌声、木构与纹样走进广西非遗。",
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
