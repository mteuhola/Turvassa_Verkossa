import CourseBook from "../../components/CourseBook";
import Navbar from "../../components/Navbar";
import { CharacterPortrait } from "../../components/CourseGuide";
import { useEffect, useRef, useState } from "react";
import TopicComplete from "../../components/TopicComplete";
import CompletionBadge from "../../components/CompletionBadge";
import type { TextSizeProps } from "../../components/TextSizeControl";
import type { ActivityProgressProps } from "../../progress/courseProgress";
import type { CourseTopic, TopicCourse } from "../TopicSelection/topicCourses";
import styles from "./Theory.module.css";

interface TheoryProps extends TextSizeProps, ActivityProgressProps {
  course: TopicCourse;
  topic: Extract<CourseTopic, { kind: "theory" }>;
  continuation?: { label: string; onContinue: () => void };
}

export default function Theory(props: TheoryProps) {
  return <TheoryPages key={props.topic.path} {...props} />;
}

function TheoryPages({
  course,
  topic,
  isComplete,
  onComplete,
  continuation,
  ...textSizeProps
}: TheoryProps) {
  const [finished, setFinished] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const activeArticle = useRef<HTMLElement>(null);
  const previousPage = useRef(0);
  const [pageIndex, setPageIndex] = useState(0);
  const pages = topic.content.sections;
  const isLastPage = pageIndex >= pages.length - 1;
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [topic.path, finished]);

  useEffect(() => {
    if (previousPage.current === pageIndex) return;
    previousPage.current = pageIndex;
    const article = activeArticle.current;
    (article?.querySelector("h2") ?? article)?.focus();
  }, [pageIndex]);

  function changePage(nextIndex: number) {
    if (nextIndex < 0 || nextIndex >= pages.length) return;
    setPageIndex(nextIndex);
  }

  function continueCourse() {
    if (continuation) {
      continuation.onContinue();
      return;
    }
    onComplete();
    setFinished(true);
    window.scrollTo(0, 0);
  }

  if (finished) {
    return (
      <TopicComplete course={course} topicId={topic.id} {...textSizeProps} />
    );
  }

  return (
    <div className={styles.root} data-course={course.id}>
      <Navbar
        {...textSizeProps}
        backTo={course.path}
        backLabel="Takaisin aiheisiin"
      />
      <CourseBook className={styles.main}>
        <header className={styles.header}>
          <p className={styles.course}>{course.title}</p>
          <h1 ref={heading} tabIndex={-1}>
            {topic.title}
          </h1>
          {isComplete && <CompletionBadge />}
        </header>
        <div className={styles.pages}>
          {(pages.length ? pages : [undefined]).map((page, index) => (
            <article
              key={index}
              ref={index === pageIndex ? activeArticle : undefined}
              className={styles.content}
              aria-label={
                page?.heading ||
                `${topic.title}, sivu ${index + 1} / ${Math.max(1, pages.length)}`
              }
              tabIndex={page?.heading ? undefined : -1}
              aria-hidden={index !== pageIndex}
              inert={index !== pageIndex}
              data-active={index === pageIndex}
            >
              {page && (
                <section className={styles.section}>
                  {page.heading && <h2 tabIndex={-1}>{page.heading}</h2>}
                  {"reminders" in page ? (
                    <ol>
                      {page.reminders.map((reminder) => (
                        <li key={reminder}>{reminder}</li>
                      ))}
                    </ol>
                  ) : (
                    page.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))
                  )}
                  {page.characterPortrait && (
                    <div className={styles.portrait}>
                      <CharacterPortrait courseId={course.id} complete />
                    </div>
                  )}
                </section>
              )}
            </article>
          ))}
        </div>
        <footer className={styles.continue}>
          <span className={styles.pageCount} role="status" aria-live="polite">
            Sivu {pageIndex + 1} / {Math.max(1, pages.length)}
          </span>
          <div
            className={styles.pageNavigation}
            role="group"
            aria-label="Teorian sivut"
          >
            <button
              type="button"
              aria-label="Edellinen sivu"
              title="Edellinen sivu"
              aria-disabled={pageIndex === 0}
              onClick={() => changePage(pageIndex - 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 12H5m7-7-7 7 7 7" />
              </svg>
              Edellinen
            </button>
            <button
              type="button"
              aria-label="Seuraava sivu"
              title="Seuraava sivu"
              aria-disabled={isLastPage}
              onClick={() => changePage(pageIndex + 1)}
            >
              Seuraava
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </button>
          </div>
          <button type="button" disabled={!isLastPage} onClick={continueCourse}>
            {continuation?.label ?? "Valmis"}
            <span aria-hidden="true"> →</span>
          </button>
        </footer>
      </CourseBook>
    </div>
  );
}
