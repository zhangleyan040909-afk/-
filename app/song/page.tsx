import type { Metadata } from "next";
import { TopicPage } from "../TopicPage";
import { siteAssetPath } from "../site-path";
import { topics } from "../site-data";

export const metadata: Metadata = {
  title: `${topics.song.title}｜听见锦纹里的风雨桥`,
  description: topics.song.lead,
  openGraph: { images: [siteAssetPath(topics.song.hero.src)] },
};

export default function SongPage() {
  return <TopicPage topic={topics.song} />;
}
