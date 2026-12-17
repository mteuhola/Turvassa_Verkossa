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
import { topicCourses } from "./pages/TopicSelection/topicCourses";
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

function LegacyFinancialRoute() {
  const location = useLocation();
  return (
    <Navigate
      replace
      to={
        location.pathname.replace(
          "/course/romance-fraud",
          "/course/financial-fraud",
        ) +
        location.search +
        location.hash
      }
    />
  );
}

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
  { path: "/course/financial-fraud/help-raija", Component: RaijaActivity },
  { path: "/course/financial-fraud/theory", Component: RomanceActivity },
  {
    path: "/course/financial-fraud/investment-offers",
    Component: InvestmentActivity,
  },
  { path: "/course/passwords/password-strength", Component: PasswordCourse },
  { path: "/course/passwords/help-sanna", Component: SannaActivity },
  { path: "/course/phishing/help-kaarlo", Component: KaarloActivity },
];

const phishingModes = ["introduction", "safe-responses"] as const;
const activityPaths = new Set([
  ...activityRoutes.map(({ path }) => path),
  "/course/passwords/introduction",
  ...phishingModes.map((mode) => `/course/phishing/${mode}`),
]);

function RouteTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const course = topicCourses.find(({ path }) =>
      matchPath({ path, end: false }, pathname),
    );
    const topic = course?.topics.find(({ path }) => matchPath(path, pathname));
    const pageTitle = matchPath("/api/store", pathname) ? "Kolikkokauppa" : topic?.title;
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
        <Route path="/api/store" element={<Store {...textSizeProps} balance={balance} purchases={purchases} buyPuzzle={buyPuzzle} gold={gold} changeGold={changeGold} />} />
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
          path="/course/romance-fraud/*"
          element={<LegacyFinancialRoute />}
        />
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
          path="/course/passwords/introduction"
          element={
            <Suspense fallback={<p role="status">Ladataan aihetta…</p>}>
              <PasswordCourse
                key="password-introduction"
                mode="introduction"
                {...textSizeProps}
                {...progressProps("/course/passwords/introduction")}
              />
            </Suspense>
          }
        />
        <Route
          path="/course/passwords/theory"
          element={
            <Navigate replace to="/course/passwords/password-strength" />
          }
        />
        <Route
          path="/course/phishing/suspicious-email"
          element={<Navigate replace to="/course/phishing/introduction" />}
        />
        <Route
          path="/course/phishing/theory"
          element={<Navigate replace to="/course/phishing/safe-responses" />}
        />
        {phishingModes.map((mode) => (
          <Route
            key={mode}
            path={`/course/phishing/${mode}`}
            element={
              <Suspense fallback={<p role="status">Ladataan harjoitusta…</p>}>
                <PhishingLesson
                  key={mode}
                  mode={mode}
                  {...textSizeProps}
                  {...progressProps(`/course/phishing/${mode}`)}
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
            path={`${course.path}/quiz`}
            element={
              <Suspense fallback={<p role="status">Ladataan tietovisaa…</p>}>
                <Quiz
                  key={course.id}
                  course={course}
                  quiz={courseQuizzes[course.id]}
                  {...textSizeProps}
                  {...progressProps(`${course.path}/quiz`)}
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
