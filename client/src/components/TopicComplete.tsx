import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import type { TopicCourse } from "../pages/TopicSelection/topicCourses";
import CompletionBadge from "./CompletionBadge";
import CourseBook from "./CourseBook";
import Navbar from "./Navbar";
import type { TextSizeProps } from "./TextSizeControl";
import TopicCompletionProgress from "./TopicCompletionProgress";
import styles from "./TopicComplete.module.css";

export default function TopicComplete({
  course,
  topicId,
  ...textSizeProps
}: TextSizeProps & { course: TopicCourse; topicId: string }) {
  const index = course.topics.findIndex((topic) => topic.id === topicId);
  const topic = course.topics[index];
  const next = course.topics[index + 1];
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div data-course={course.id}>
      <Navbar
        {...textSizeProps}
        backTo={course.path}
        backLabel="Takaisin aiheisiin"
      />
      <CourseBook className={styles.main}>
        <h1 ref={heading} tabIndex={-1}>
          {topic.title} suoritettu
        </h1>
        <CompletionBadge />
        <TopicCompletionProgress />
        <Link className={styles.next} to={next?.path ?? course.path}>
          {next ? `Seuraava aihe: ${next.title}` : "Palaa aiheisiin"}
          <span aria-hidden="true"> →</span>
        </Link>
      </CourseBook>
    </div>
  );
}
