import { TopicPage } from "../TopicPage";
import { topics } from "../site-data";

export default function SongPage() {
  return <TopicPage topic={topics.song} />;
}
