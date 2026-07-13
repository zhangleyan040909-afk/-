import type { Metadata } from "next";
import { TopicPage } from "../TopicPage";
import { siteAssetPath } from "../site-path";
import { topics } from "../site-data";

export const metadata: Metadata = {
  title: `${topics.build.title}｜听见锦纹里的风雨桥`,
  description: topics.build.lead,
  openGraph: { images: [siteAssetPath(topics.build.hero.src)] },
};

export default function BuildPage() {
  return <TopicPage topic={topics.build} />;
}
