import { parseProgress } from "./courseProgress";
import { topicCourses } from "../pages/TopicSelection/topicCourses";

export const puzzles = {
  crossword: "Sanaristikko",
  wordsearch: "Sanahaku",
} as const;
export type PuzzleId = keyof typeof puzzles;
export const goldPrice = 70;
export type GoldTheme = "unowned" | "on" | "off";
export function goldAvailable(purchases: PuzzleId[]) {
  return purchases.length === Object.keys(puzzles).length;
}
export interface LearnerProgress {
  gold: GoldTheme;
  completed: string[];
  purchases: PuzzleId[];
}

export function readLearnerProgress(raw: string | null): LearnerProgress {
  let value;
  try {
    value = JSON.parse(raw ?? "null");
  } catch {
    value = null;
  }
  if (!value || Array.isArray(value)) {
    return { completed: parseProgress(raw), purchases: [], gold: "unowned" };
  }
  const purchases = new Set<PuzzleId>();
  if (Array.isArray(value.purchases)) {
    for (const id of value.purchases) {
      if (id === "crossword" || id === "wordsearch") purchases.add(id);
    }
  }
  return {
    completed: parseProgress(JSON.stringify(value.completed) ?? null),
    purchases: [...purchases],
    gold: goldAvailable([...purchases]) && (value.gold === "on" || value.gold === "off") ? value.gold : "unowned",
  };
}

export function puzzlePrice(previousPurchases: number) {
  return previousPurchases === 0 ? 50 : 100;
}

export function coinBalance({ completed, purchases, gold }: LearnerProgress) {
  const earned = topicCourses
    .flatMap((course) => course.topics)
    .reduce(
      (total, topic) =>
        total + (completed.includes(topic.path) ? topic.coins : 0),
      0,
    );
  return (
    earned - (gold === "unowned" ? 0 : goldPrice) -
    purchases.reduce((spent, _, index) => spent + puzzlePrice(index), 0)
  );
}
