import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "织、歌、构：锦纹里的风雨桥",
  description:
    "广西民族非遗青年实践档案，记录壮锦纹样、侗族大歌、风雨桥、鼓楼、传承人与驻村行动者的故事。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "织、歌、构：锦纹里的风雨桥",
    description:
      "从壮锦纹样走向侗乡歌声，从织机、鼓楼到风雨桥，记录仍在村寨生活中生长的非遗。",
    images: ["/hero-brocade-bridge.png"],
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
