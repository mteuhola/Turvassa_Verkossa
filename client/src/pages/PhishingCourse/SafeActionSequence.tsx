import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import TopicCompletionProgress from "../../components/TopicCompletionProgress";
import { safeResponseScenarios } from "./safeResponses";
import styles from "./PhishingCourse.module.css";

export default function SafeActionSequence({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const scenario = safeResponseScenarios[index];
  const question = scenario?.questions[questionIndex];
  const answer = selected === null ? undefined : question?.choices[selected];
  const hasNextQuestion =
    scenario && questionIndex + 1 < scenario.questions.length;
  const isLast = index === safeResponseScenarios.length - 1;

  useEffect(() => {
    if (questionIndex > 0) questionHeading.current?.focus();
    else if (index > 0) heading.current?.focus();
  }, [index, questionIndex]);

  function advance() {
    setSelected(null);
    if (hasNextQuestion) {
      setQuestionIndex(questionIndex + 1);
      return;
    }
    if (isLast) onComplete();
    setQuestionIndex(0);
    setIndex(index + 1);
  }

  if (!scenario)
    return (
      <section className={styles.practiceResult}>
        <h2 ref={heading} tabIndex={-1}>
          Harjoitus valmis
        </h2>
        <p>
          Harjoittelit maksupyynnön tarkistamista kirjastosta ja ystävältä ennen
          maksamista.
        </p>
        <TopicCompletionProgress />
        <div className={styles.actions}>
          <Link
            className={`${styles.action} ${styles.primaryAction}`}
            to="/kurssi/tietojenkalastelu/auta-kaarloa"
          >
            Jatka: Auta Kaarloa
          </Link>
        </div>
      </section>
    );

  return (
    <>
      <h2 ref={heading} tabIndex={-1}>
        Viesti {index + 1}/{safeResponseScenarios.length}
      </h2>
      <p>Lue viesti ja vastaa kysymyksiin.</p>
      {"channel" in scenario && scenario.channel === "sms" ? (
        <article className={styles.sms} aria-labelledby="sms-sender">
          <header className={styles.smsHeader}>
            <span className={styles.smsAvatar} aria-hidden="true">
              {scenario.sender.charAt(0)}
            </span>
            <h3 id="sms-sender">{scenario.sender}</h3>
          </header>
          <div className={styles.smsBubble}>
            {scenario.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <small>{scenario.time}</small>
        </article>
      ) : (
        <article
          className={styles.practiceMessage}
          aria-labelledby="practice-subject"
        >
          <header className={styles.emailHeader}>
            <h3 id="practice-subject" className={styles.subject}>
              {scenario.subject}
            </h3>
            <dl className={styles.emailMetadata}>
              <dt>Lähettäjä</dt>
              <dd>
                {scenario.sender}
                <br />
                {scenario.address}
              </dd>
              <dt>Saapunut</dt>
              <dd>{scenario.time}</dd>
            </dl>
          </header>
          <div className={styles.emailBody}>
            {scenario.paragraphs.map((paragraph) => (
              <p className={styles.emailParagraph} key={paragraph}>
                {paragraph}
              </p>
            ))}
            {"link" in scenario && (
              <p className={styles.emailParagraph}>{scenario.link}</p>
            )}
          </div>
        </article>
      )}
      <section
        className={styles.practiceDecision}
        aria-labelledby="practice-question"
      >
        <p id="question-progress">
          Kysymys {questionIndex + 1}/{scenario.questions.length}
        </p>
        <h2
          id="practice-question"
          ref={questionHeading}
          tabIndex={-1}
          aria-describedby="question-progress"
        >
          {question.prompt}
        </h2>
        <div className={styles.practiceAnswerChoices}>
          {question.choices.map((choice, i) => (
            <button
              type="button"
              className={styles.action}
              key={choice.label}
              aria-pressed={selected === i}
              disabled={answer?.correct}
              onClick={() => setSelected(i)}
            >
              {choice.label}
            </button>
          ))}
        </div>
        <div role="status" aria-atomic="true">
          {answer && (
            <p className={styles.feedback}>
              {answer.feedback}
              {!answer.correct && " Kokeile uudelleen."}
            </p>
          )}
        </div>
        {answer?.correct && (
          <button
            type="button"
            className={`${styles.action} ${styles.primaryAction}`}
            onClick={advance}
          >
            {hasNextQuestion
              ? "Seuraava kysymys"
              : isLast
                ? "Päätä harjoitus"
                : "Seuraava viesti"}
          </button>
        )}
      </section>
    </>
  );
}
