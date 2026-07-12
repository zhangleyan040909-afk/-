import type { Metadata } from "next";
import { TopicPage } from "../TopicPage";
import { topics } from "../site-data";

export const metadata: Metadata = {
  title: `${topics.patterns.title}｜听见锦纹里的风雨桥`,
  description: topics.patterns.lead,
  openGraph: { images: [topics.patterns.hero.src] },
};

export default function PatternsPage() {
  return <TopicPage topic={topics.patterns} />;
}
