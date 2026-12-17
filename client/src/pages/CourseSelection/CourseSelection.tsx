import { useEffect, useRef } from "react";
import Navbar from "../../components/Navbar";
import coin from "../../assets/kyberkolikko.svg";
import FeedbackForm from "../../components/FeedbackForm";
import { Link } from "react-router-dom";
import CourseProgress from "../../components/CourseProgress";
import { CourseIcon } from "../../components/icons";
import type { TopicCourse } from "../TopicSelection/topicCourses";
import type { TextSizeProps } from "../../components/TextSizeControl";
import styles from "./CourseSelection.module.css";

const courseDetails: Record<string, { description: string; duration: string }> =
  {
    passwords: {
      description:
        "Kokeile, millainen salasana on helppo muistaa mutta vaikea arvata.",
      duration: "Noin 20 minuuttia",
    },
    phishing: {
      description:
        "Harjoittele huijausviestien ja epäilyttävien linkkien tunnistamista.",
      duration: "Noin 20 minuuttia",
    },
    "financial-fraud": {
      description:
        "Harjoittele epäilyttävien sijoitustarjousten ja verkossa esitettyjen rahapyyntöjen tunnistamista.",
      duration: "Noin 25 minuuttia",
    },
  };

export default function CourseSelection({
  progressCourses,
  golden,
  onResetProgress,
  ...textSizeProps
}: TextSizeProps & {
  progressCourses: TopicCourse[];
  golden: boolean;
  onResetProgress: () => boolean;
}) {
  const aboutDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = aboutDialog.current;
    if (!dialog || dialog.open) return;

    const storageKey = "turvassa-verkossa-about-shown";
    try {
      if (sessionStorage.getItem(storageKey)) return;
      dialog.showModal();
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // Storage can be unavailable in restricted browsing contexts.
    }
  }, []);

  return (
    <div className={styles.root} data-golden={golden}>
      <Navbar {...textSizeProps} />
      <main className={`${styles.main} ${styles.selection}`}>
        <header className={styles.hero}>
          <h1>Tervetuloa oppimaan!</h1>
          <p>
            Täällä voit harjoitella turvallista verkon käyttöä. Voit edetä omaan
            tahtiisi. Muistathan sulkea välilehden lopettaessasi.
          </p>
        </header>
        <section aria-labelledby="courses-title">
          <div className={styles.sectionHeading}>
            <h2 id="courses-title">Kurssit</h2>
          </div>
          <ul className={styles.courses}>
            {progressCourses.map((course) => {
              const details = courseDetails[course.id];
              const started = course.topics.some((topic) => topic.isComplete);
              return (
                <li key={course.id} data-course={course.id}>
                  <Link
                    to={course.path}
                    className={`group ${styles.course}`}
                    aria-labelledby={`${course.id}-action ${course.id}-title`}
                  >
                    <span className={`aspect-square rounded-xl bg-course-tint ${styles.courseIcon}`} aria-hidden="true">
                      <CourseIcon courseId={course.id} />
                    </span>
                    <div className={styles.content}>
                      <h3 id={`${course.id}-title`}>{course.title}</h3>
                      {details && <p>{details.description}</p>}
                      <span className={styles.meta}>
                        {details && <span>{details.duration}</span>}
                        <span>
                          {course.topics.length}{" "}
                          {course.topics.length === 1 ? "aihe" : "aihetta"}
                        </span>
                      </span>
                    </div>
                    <div className={styles.courseAction}>
                      <CourseProgress course={course} />
                      <span id={`${course.id}-action`} className={styles.open}>
                        {course.isComplete
                          ? "Kertaa kurssia"
                          : started
                            ? "Jatka kurssia"
                            : "Avaa kurssi"}
                        <span className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        <div className={styles.heroActions}>
          <button
            type="button"
            className={styles.aboutButton}
            aria-haspopup="dialog"
            aria-controls="about-site-dialog"
            onClick={() => aboutDialog.current?.showModal()}
          >
            Mikä tämä sivusto on?
          </button>
          <a className={styles.aboutButton} href="/kurssien-tiivistelma.pdf">
            Avaa kurssien tiivistelmä (PDF)
          </a>
          <Link className={styles.aboutButton} to="/api/store">
            <img src={coin} alt="" width="24" height="24" />
            Kolikkokauppa
          </Link>
        </div>
        <FeedbackForm onResetProgress={onResetProgress} />
      </main>
      <dialog
        ref={aboutDialog}
        id="about-site-dialog"
        className={styles.aboutDialog}
        aria-labelledby="about-site-title"
        aria-describedby="about-site-description"
      >
        <div className={styles.aboutContent}>
          <h2 id="about-site-title">Mikä tämä sivusto on?</h2>
          <p id="about-site-description">
            Tämä sivusto on osa tietotekniikan diplomityötä, jossa arvioidaan
            pelillistetyn oppimisympäristön vaikutusta tietoturvataitojen
            oppimiseen.
            <br />
            <br />
            Sivuston on tarkoitus tarjota käyttäjilleen hyödyllistä ja opettavaa
            sisältöä, joten palautteen antaminen on arvostettua! Palautetta on
            mahdollista antaa päävalikon alareunasta{" "}
            <strong>Anna palautetta</strong> -painikkeen kautta. 
            Jos haluat aloittaa kokonaan alusta, voit painaa alareunan{" "}
            <strong>Nollaa edistyminen</strong> -painiketta.
            <br />
            <br />
            Sivusto ei kysy henkilökohtaisia tietojasi, eikä tänne tarvitse
            luoda käyttäjää edetäkseen tehtävissä. Palautetta hyödynnetään
            sisällön parantamisessa ja diplomityön aineistona. Tämän tekstilaatikon
            saat uudelleen näkyviin <strong>Mikä tämä sivusto on?</strong> -painikkeella.
            <br />
            <br />
            Tehtävien suorittamisesta saat opetusympäristön sisäisiä{" "}
            <span className={styles.currency}>KyberKolikoita<img src={coin} alt="" /></span>. Niillä voit
            "ostaa" lisää tehtäviä sekä sivuston koristeita päävalikon <strong>Kolikkokauppa</strong>-sivulta. 
            Kolikoita voi ansaita ainoastaan tehtävistä, eikä niihin voi käyttää oikeaa rahaa.
            <br />
            <br />
            Mukavia oppimishetkiä sivuston parissa!
            <br />
            <br />
            Terveisin <strong>Markus Teuhola</strong>, sivuston ylläpitäjä
          </p>
        </div>
        <footer className={styles.aboutFooter}>
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => aboutDialog.current?.close()}
          >
            Sulje
          </button>
        </footer>
      </dialog>
    </div>
  );
}
