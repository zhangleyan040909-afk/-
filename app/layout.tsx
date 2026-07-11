import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "织、歌、构：锦纹里的风雨桥",
  description:
    "广西壮锦与侗族村寨暑期社会实践数字展馆，连接壮锦纹样、侗族大歌、风雨桥、鼓楼、传承人与驻村故事。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "织、歌、构：锦纹里的风雨桥",
    description:
      "经纬藏山，歌声过桥；檐下听雨，村中问艺。行前先立线上展馆，实地后持续更新影像、录音与人物档案。",
    images: ["/topic-atlas-v3.png"],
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
