import type { Metadata } from "next";
import { TopicPage } from "../TopicPage";
import { siteAssetPath } from "../site-path";
import { topics } from "../site-data";

export const metadata: Metadata = {
  title: `${topics.field.title}｜听见锦纹里的风雨桥`,
  description: topics.field.lead,
  openGraph: { images: [siteAssetPath(topics.field.hero.src)] },
};

export default function FieldPage() {
  return <TopicPage topic={topics.field} />;
}
