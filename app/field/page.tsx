import type { Metadata } from "next";
import { TopicPage } from "../TopicPage";
import { topics } from "../site-data";

export const metadata: Metadata = {
  title: `${topics.field.title}｜听见八桂`,
  description: topics.field.lead,
  openGraph: { images: [topics.field.hero.src] },
};

export default function FieldPage() {
  return <TopicPage topic={topics.field} />;
}
