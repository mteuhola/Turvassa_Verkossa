import { useRef, useState } from "react";
import { CharacterPortrait } from "../../components/CourseGuide";
import { kaarloEmails, isKaarloDecisionCorrect } from "./kaarloEmails";
import KaarloFeedback from "./KaarloFeedback";
import InspectableLink from "./InspectableLink";
import { PracticeInbox, PracticeMessageList } from "./PracticeInbox";
import styles from "./PhishingCourse.module.css";

type Action = "report" | "restore";

function KaarloLink({
  text,
  destination,
}: {
  text: string;
  destination: string;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <span className={styles.emailPart}>
      <InspectableLink
        id="kaarlo"
        text={text}
        destination={destination}
        expanded={expanded}
        onToggle={() => setExpanded(!expanded)}
      />
    </span>
  );
}

export default function KaarloInbox({
  onComplete,
  onSelect,
}: {
  onComplete: () => void;
  onSelect: (index: number | null) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [folder, setFolder] = useState<"inbox" | "junk">("inbox");
  const [actions, setActions] = useState<Record<string, Action>>({});
  const [feedback, setFeedback] = useState<{
    title: string;
    explanation: string;
    response?: string;
  } | null>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);
  const email = selected === null ? null : kaarloEmails[selected];
  const reported = kaarloEmails.filter(
    (item) => actions[item.id] === "report",
  ).length;
  const sorted = kaarloEmails.every((item, index) =>
    isKaarloDecisionCorrect(index, actions[item.id] === "report"),
  );
  const visible = kaarloEmails.filter(
    (item) => (actions[item.id] === "report") === (folder === "junk"),
  );

  function act(action: Action) {
    if (!email || selected === null) return;
    setActions((current) => ({ ...current, [email.id]: action }));
    const correct = isKaarloDecisionCorrect(selected, action === "report");
    setFeedback({
      title: correct
        ? action === "report"
          ? "Huijausviesti siirretty roskapostiin"
          : "Viesti palautettu saapuneisiin"
        : "Pohditaan vielä",
      explanation: email.explanation,
      response: correct ? email.response : undefined,
    });
  }

  function dismissFeedback() {
    setFeedback(null);
    setSelected(null);
    onSelect(null);
    requestAnimationFrame(() => listHeading.current?.focus());
  }

  return (
    <section aria-label="Kaarlon harjoitussähköposti">
      <p>
        Avaa viestejä haluamassasi järjestyksessä. Ilmoita huijausviestit
        tietojenkalasteluksi <strong>Ilmoita huijaukseksi</strong> -painikkeella
        . Jätä muut viestit saapuneisiin. Kun olet valmis, voit painaa{" "}
        <strong>Valmis</strong> -painiketta. Linkkejä ei tarvitse avata tehtävän
        suorittamiseksi.
      </p>
      <PracticeInbox
        title="Kaarlon sähköposti"
        address="kaarlo@kuustonen.fi"
        folders={
          <>
            {(["inbox", "junk"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={folder === value}
                onClick={() => {
                  setFolder(value);
                  setSelected(null);
                  onSelect(null);
                }}
              >
                {value === "inbox"
                  ? `Saapuneet (${kaarloEmails.length - reported})`
                  : `Roskaposti (${reported})`}
              </button>
            ))}
          </>
        }
      >
        <h2 ref={listHeading} tabIndex={-1}>
          {folder === "inbox" ? "Saapuneet" : "Roskaposti"}
        </h2>
        {visible.length === 0 ? (
          <p>Tässä kansiossa ei ole viestejä.</p>
        ) : (
          <PracticeMessageList
            messages={visible}
            selectedId={email?.id}
            selectedContent={
              email ? (
                <>
                  <div
                    className={`${styles.kaarloConcern} ${styles.kaarloEmailContext}`}
                    role="region"
                    aria-labelledby="kaarlo-context-heading"
                    aria-describedby="kaarlo-context-text"
                  >
                    <div className={styles.kaarloPortrait}>
                      <CharacterPortrait courseId="phishing" />
                    </div>
                    <div className={styles.kaarloContextText}>
                      <h2 id="kaarlo-context-heading">
                        Kaarlo kertoo viestistä
                      </h2>
                      <p id="kaarlo-context-text">{email.context}</p>
                    </div>
                  </div>
                  <div
                    className={styles.mailCommandBar}
                    role="group"
                    aria-label="Viestin toiminnot"
                  >
                    {actions[email.id] === "report" ? (
                      <button
                        className={styles.action}
                        type="button"
                        onClick={() => act("restore")}
                      >
                        Ei roskapostia, palauta saapuneisiin
                      </button>
                    ) : (
                      <button
                        className={`${styles.action} ${styles.mailIconAction}`}
                        type="button"
                        aria-label="Ilmoita tietojenkalasteluksi ja siirrä roskapostiin"
                        title="Ilmoita tietojenkalasteluksi ja siirrä roskapostiin"
                        onClick={() => act("report")}
                      >
                        <strong>Ilmoita huijaukseksi</strong>
                        <svg
                          viewBox="0 0 24 24"
                          width="24"
                          height="24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 3 2 21h20L12 3Z" />
                          <path d="M12 9v5m0 3v.1" />
                        </svg>
                        <svg
                          viewBox="0 0 24 24"
                          width="24"
                          height="24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
                        </svg>
                      </button>
                    )}
                    <button
                      className={styles.action}
                      type="button"
                      onClick={() => {
                        setSelected(null);
                        onSelect(null);
                        requestAnimationFrame(() =>
                          listHeading.current?.focus(),
                        );
                      }}
                    >
                      Sulje viesti
                    </button>
                  </div>
                  <article
                    className={styles.email}
                    aria-labelledby="kaarlo-subject"
                  >
                    <div className={styles.mailToolbar}>
                      <span>
                        {actions[email.id] === "report"
                          ? "Roskaposti"
                          : "Saapuneet"}
                      </span>
                      <span>Kaarlon sähköposti</span>
                    </div>
                    <header className={styles.emailHeader}>
                      <h2 id="kaarlo-subject">{email.subject}</h2>
                      <dl className={styles.emailMetadata}>
                        <dt>Lähettäjä</dt>
                        <dd>
                          {email.sender}
                          <br />
                          {email.address}
                        </dd>
                        <dt>Vastaanottaja</dt>
                        <dd>kaarlo@kuustonen.fi</dd>
                        <dt>Saapunut</dt>
                        <dd>{email.time}</dd>
                        <dt>Liitteet</dt>
                        <dd>{email.attachment ?? "Ei liitteitä"}</dd>
                      </dl>
                    </header>
                    <div className={styles.emailBody}>
                      {email.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {email.link && <KaarloLink {...email.link} />}
                    </div>
                  </article>
                </>
              ) : null
            }
            onSelect={(id) => {
              const index = kaarloEmails.findIndex((item) => item.id === id);
              const nextSelected = selected === index ? null : index;
              setSelected(nextSelected);
              onSelect(nextSelected);
            }}
          />
        )}
        {!email && <p>Valitse viesti luettelosta nähdäksesi sen sisällön.</p>}
      </PracticeInbox>
      <p id="kaarlo-completion-help" role="status">
        {sorted
          ? "Viestit ovat oikeissa kansioissa!"
          : "Voit jatkaa, kun huijausviestit ovat roskapostissa ja muut viestit saapuneissa."}
      </p>
      <button
        type="button"
        className={`${styles.action} ${styles.primaryAction}`}
        aria-describedby="kaarlo-completion-help"
        disabled={!sorted}
        onClick={() => {
          if (sorted) onComplete();
        }}
      >
        Valmis
      </button>
      {feedback && (
        <KaarloFeedback
          {...feedback}
          onDismiss={dismissFeedback}
          onConfirm={dismissFeedback}
        />
      )}
    </section>
  );
}
