import { resetVisitorId } from "../visitorId";
import { resetStoredProgress } from "./resetProgress";
import { practicePasswordStorageKey } from "./practicePassword";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  applyProgress,
  completeTopic,
  progressStorageKey,
} from "./courseProgress";
import {
  coinBalance,
  goldAvailable,
  goldPrice,
  type GoldTheme,
  puzzlePrice,
  readLearnerProgress,
  type LearnerProgress,
  type PuzzleId,
} from "./wallet";

export function useCourseProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      localStorage.removeItem(practicePasswordStorageKey);
      return readLearnerProgress(localStorage.getItem(progressStorageKey));
    } catch {
      return readLearnerProgress(null);
    }
  });

  const sessionProgress = useRef(progress);
  const storageAvailable = useRef(true);
  const updateProgress = useCallback((next: LearnerProgress) => {
    sessionProgress.current = next;
    setProgress(next);
  }, []);

  useEffect(() => {
    function syncProgress(event: StorageEvent) {
      if (event.key !== progressStorageKey && event.key !== null) return;
      if (event.storageArea === localStorage && storageAvailable.current) {
        updateProgress(
          readLearnerProgress(localStorage.getItem(progressStorageKey)),
        );
      }
    }
    window.addEventListener("storage", syncProgress);
    return () => window.removeEventListener("storage", syncProgress);
  }, [updateProgress]);

  const transact = useCallback(
    (change: (previous: LearnerProgress) => LearnerProgress) => {
      function recordChange() {
        let previous = sessionProgress.current;
        if (storageAvailable.current) {
          try {
            previous = readLearnerProgress(
              localStorage.getItem(progressStorageKey),
            );
          } catch {
            storageAvailable.current = false;
          }
        }
        const next = change(previous);
        if (next !== previous && storageAvailable.current) {
          try {
            localStorage.setItem(progressStorageKey, JSON.stringify(next));
          } catch {
            storageAvailable.current = false;
          }
        }
        updateProgress(next);
        return next !== previous;
      }
      // Check the latest balance and commit the change under the same lock.
      return navigator.locks
        ? navigator.locks.request(progressStorageKey, recordChange)
        : Promise.resolve(recordChange());
    },
    [updateProgress],
  );
  function markComplete(path: string) {
    return transact((previous) => {
      const completed = completeTopic(previous.completed, path);
      return completed === previous.completed
        ? previous
        : { ...previous, completed };
    });
  }
  function buyPuzzle(id: PuzzleId, quotedPrice: number) {
    return transact((previous) => {
      const price = puzzlePrice(previous.purchases.length);
      if (
        previous.purchases.includes(id) ||
        price !== quotedPrice ||
        coinBalance(previous) < price
      )
        return previous;
      return { ...previous, purchases: [...previous.purchases, id] };
    });
  }

  const resetProgress = useCallback(() => {
    let persisted = true;
    try {
      resetStoredProgress(localStorage);
    } catch {
      persisted = false;
    }
    storageAvailable.current = persisted;
    updateProgress(readLearnerProgress(null));
    const visitor = resetVisitorId();
    return visitor.persisted && persisted;
  }, [updateProgress]);
  const courses = useMemo(
    () => applyProgress(progress.completed),
    [progress.completed],
  );
  return {
    courses,
    markComplete,
    resetProgress,
    balance: coinBalance(progress),
    purchases: progress.purchases,
    buyPuzzle,
    gold: progress.gold,
    changeGold: (expected: GoldTheme) => transact(previous => {
      if (!goldAvailable(previous.purchases) || previous.gold !== expected) return previous;
      if (expected === "unowned" && coinBalance(previous) < goldPrice) return previous;
      return { ...previous, gold: expected === "on" ? "off" : "on" };
    }),
  };
}
