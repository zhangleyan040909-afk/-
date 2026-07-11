import { TopicPage } from "../TopicPage";
import { topics } from "../site-data";

export default function PeoplePage() {
  return <TopicPage topic={topics.people} />;
}
