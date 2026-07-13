import type { Metadata } from "next";
import { TopicPage } from "../TopicPage";
import { siteAssetPath } from "../site-path";
import { topics } from "../site-data";

export const metadata: Metadata = {
  title: `${topics.weave.title}｜听见锦纹里的风雨桥`,
  description: topics.weave.lead,
  openGraph: { images: [siteAssetPath(topics.weave.hero.src)] },
};

export default function WeavePage() {
  return <TopicPage topic={topics.weave} />;
}
