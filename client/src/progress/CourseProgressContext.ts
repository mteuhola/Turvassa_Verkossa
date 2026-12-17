import { createContext } from "react";
import type { TopicCourse } from "../pages/TopicSelection/topicCourses";

export const CourseProgressContext = createContext<{
  courses: TopicCourse[];
  balance: number;
  earnedCoins: number;
}>({ courses: [], balance: 0, earnedCoins: 0 });
