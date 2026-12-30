import { courseQuizzes } from "./pages/Quiz/quizData";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  matchPath,
  useLocation,
} from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import { legacyPaths, topicCourses } from "./pages/TopicSelection/topicCourses";
import CourseSelection from "./pages/CourseSelection/CourseSelection";
import Store from "./pages/Store/Store";
import { useTextSize } from "./useTextSize";
import TopicSelection from "./pages/TopicSelection/TopicSelection";
import { useCourseProgress } from "./progress/useCourseProgress";
import CourseAccess from "./progress/CourseAccess";

const PasswordCourse = lazy(
  () => import("./pages/PasswordCourse/PasswordCourse"),
);

const PhishingLesson = lazy(
  () => import("./pages/PhishingCourse/PhishingLesson"),
);

const InvestmentActivity = lazy(
  () => import("./pages/FinancialFraud/InvestmentActivity"),
);
const RomanceActivity = lazy(
  () => import("./pages/FinancialFraud/RomanceActivity"),
);
const RaijaActivity = lazy(
  () => import("./pages/FinancialFraud/RaijaActivity"),
);

const Theory = lazy(() => import("./pages/Theory/Theory"));
const SannaActivity = lazy(
  () => import("./pages/PasswordCourse/SannaActivity"),
);

const Quiz = lazy(() => import("./pages/Quiz/Quiz"));
const KaarloActivity = lazy(
  () => import("./pages/PhishingCourse/KaarloActivity"),
);

const activityRoutes = [
  {
    path: "/kurssi/sijoitus-ja-romanssihuijaukset/auta-raijaa",
    Component: RaijaActivity,
  },
  {
    path: "/kurssi/sijoitus-ja-romanssihuijaukset/romanssihuijaukset",
    Component: RomanceActivity,
  },
  {
    path: "/kurssi/sijoitus-ja-romanssihuijaukset/sijoitushuijaukset",
    Component: InvestmentActivity,
  },
  {
    path: "/kurssi/salasanat/salasanojen-muistaminen",
    Component: PasswordCourse,
  },
  { path: "/kurssi/salasanat/auta-sannaa", Component: SannaActivity },
  { path: "/kurssi/tietojenkalastelu/auta-kaarloa", Component: KaarloActivity },
];

const phishingModes = [
  { mode: "introduction", path: "/kurssi/tietojenkalastelu/johdanto" },
  {
    mode: "safe-responses",
    path: "/kurssi/tietojenkalastelu/turvallinen-toiminta",
  },
] as const;
const activityPaths = new Set([
  ...activityRoutes.map(({ path }) => path),
  "/kurssi/salasanat/johdanto",
  ...phishingModes.map(({ path }) => path),
]);

function RouteTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const course = topicCourses.find(({ path }) =>
      matchPath({ path, end: false }, pathname),
    );
    const topic = course?.topics.find(({ path }) => matchPath(path, pathname));
    const pageTitle = matchPath("/kauppa", pathname)
      ? "Kolikkokauppa"
      : topic?.title;
    document.title = [pageTitle, course?.title, "Turvassa Verkossa"]
      .filter(Boolean)
      .join(" | ");
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <LearningEnvironment />
    </BrowserRouter>
  );
}

function LearningEnvironment() {
  const progress = useCourseProgress();
  const textSizeProps = useTextSize();
  const { pathname } = useLocation();
  return (
    <LearningRoutes
      key={pathname}
      {...progress}
      textSizeProps={textSizeProps}
    />
  );
}

function LearningRoutes({
  courses,
  markComplete,
  balance,
  purchases,
  buyPuzzle,
  gold,
  changeGold,
  resetProgress,
  textSizeProps,
}: ReturnType<typeof useCourseProgress> & {
  textSizeProps: ReturnType<typeof useTextSize>;
}) {
  const { search, hash } = useLocation();
  const [earnedCoins, setEarnedCoins] = useState(0);
  const progressProps = (path: string) => {
    const topic = courses
      .flatMap((course) => course.topics)
      .find((item) => item.path === path);
    return {
      isComplete: topic?.isComplete ?? false,
      onComplete: async () =>
        setEarnedCoins((await markComplete(path)) ? (topic?.coins ?? 0) : 0),
    };
  };
  return (
    <CourseAccess courses={courses} earnedCoins={earnedCoins} balance={balance}>
      <RouteTitle />
      <Routes>
        {Array.from(legacyPaths, ([from, pathname]) => (
          <Route
            key={from}
            path={from}
            element={<Navigate replace to={{ pathname, search, hash }} />}
          />
        ))}
        <Route
          path="/kauppa"
          element={
            <Store
              {...textSizeProps}
              balance={balance}
              purchases={purchases}
              buyPuzzle={buyPuzzle}
              gold={gold}
              changeGold={changeGold}
            />
          }
        />
        {activityRoutes.map(({ path, Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <Suspense fallback={<p role="status">Ladataan harjoitusta…</p>}>
                <Component
                  key={path}
                  {...textSizeProps}
                  {...progressProps(path)}
                />
              </Suspense>
            }
          />
        ))}
        <Route
          path="/"
          element={
            <CourseSelection
              {...textSizeProps}
              progressCourses={courses}
              golden={gold === "on"}
              onResetProgress={resetProgress}
            />
          }
        />
        <Route
          path="/kurssi/salasanat/johdanto"
          element={
            <Suspense fallback={<p role="status">Ladataan aihetta…</p>}>
              <PasswordCourse
                key="password-introduction"
                mode="introduction"
                {...textSizeProps}
                {...progressProps("/kurssi/salasanat/johdanto")}
              />
            </Suspense>
          }
        />
        {phishingModes.map(({ mode, path }) => (
          <Route
            key={mode}
            path={path}
            element={
              <Suspense fallback={<p role="status">Ladataan harjoitusta…</p>}>
                <PhishingLesson
                  key={mode}
                  mode={mode}
                  {...textSizeProps}
                  {...progressProps(path)}
                />
              </Suspense>
            }
          />
        ))}
        {courses.flatMap((course) =>
          course.topics.map((topic) =>
            topic.kind === "theory" && !activityPaths.has(topic.path) ? (
              <Route
                key={topic.path}
                path={topic.path}
                element={
                  <Suspense fallback={<p role="status">Ladataan aihetta…</p>}>
                    <Theory
                      key={topic.path}
                      course={course}
                      topic={topic}
                      {...textSizeProps}
                      {...progressProps(topic.path)}
                    />
                  </Suspense>
                }
              />
            ) : null,
          ),
        )}
        {courses.map((course) => (
          <Route
            key={course.id}
            path={course.path}
            element={<TopicSelection course={course} {...textSizeProps} />}
          />
        ))}
        {courses.map((course) => (
          <Route
            key={`${course.id}-quiz`}
            path={`${course.path}/tietovisa`}
            element={
              <Suspense fallback={<p role="status">Ladataan tietovisaa…</p>}>
                <Quiz
                  key={course.id}
                  course={course}
                  quiz={courseQuizzes[course.id]}
                  {...textSizeProps}
                  {...progressProps(`${course.path}/tietovisa`)}
                />
              </Suspense>
            }
          />
        ))}
      </Routes>
    </CourseAccess>
  );
}

export default App;
