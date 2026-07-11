import { TopicPage } from "../TopicPage";
import { topics } from "../site-data";

export default function BuildPage() {
  return <TopicPage topic={topics.build} />;
}
