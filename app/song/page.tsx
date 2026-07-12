import type { Metadata } from "next";
import { TopicPage } from "../TopicPage";
import { topics } from "../site-data";

export const metadata: Metadata = {
  title: `${topics.song.title}｜听见八桂`,
  description: topics.song.lead,
  openGraph: { images: [topics.song.hero.src] },
};

export default function SongPage() {
  return <TopicPage topic={topics.song} />;
}
