import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "织、歌、构：听见锦纹里的风雨桥",
  description:
    "广西民族非遗暑期社会实践团数字展陈，连接壮锦纹样、侗族大歌、风雨桥、鼓楼、传承人与驻村行动者。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "织、歌、构：听见锦纹里的风雨桥",
    description:
      "从壮锦纹样走进侗乡歌声，从织机、鼓楼到风雨桥，提前建立可浏览、可采集、可更新的民族非遗数字展陈。",
    images: ["/hero-stage-v2.png"],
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
