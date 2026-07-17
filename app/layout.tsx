import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { siteAssetPath } from "./site-path";
import "./globals.css";

const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://zhangleyan040909-afk.github.io/-/";
const backgroundAssets = {
  "--asset-topic-atlas": `url("${siteAssetPath("/topic-atlas-v3.png")}")`,
  "--asset-heritage-divider": `url("${siteAssetPath("/heritage-divider-v2.png")}")`,
  "--asset-motif-panels": `url("${siteAssetPath("/motif-panels-v2.png")}")`,
  "--asset-drum-tower": `url("${siteAssetPath("/heritage/build/sanjiang-drum-tower-portrait.webp")}")`,
} as CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "听见锦纹里的风雨桥｜广西非遗文化声景",
  description:
    "沿壮锦图案、侗族大歌、风雨桥与广西山水，走进一幅可听、可看、可探索的广西非遗声景。",
  icons: {
    icon: siteAssetPath("/favicon.svg"),
    shortcut: siteAssetPath("/favicon.svg"),
  },
  openGraph: {
    title: "听见锦纹里的风雨桥｜广西非遗文化声景",
    description: "锦纹里藏着山河，风雨桥收住歌声。沿歌声、木构与纹样走进广西非遗。",
    images: [siteAssetPath("/soundscape-timber-merge.png")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" style={backgroundAssets}>
      <body>{children}</body>
    </html>
  );
}
