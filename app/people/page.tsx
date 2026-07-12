import type { Metadata } from "next";
import { TopicPage } from "../TopicPage";
import { topics } from "../site-data";

export const metadata: Metadata = {
  title: `${topics.people.title}｜听见锦纹里的风雨桥`,
  description: topics.people.lead,
  openGraph: { images: [topics.people.hero.src] },
};

export default function PeoplePage() {
  return <TopicPage topic={topics.people} />;
}
