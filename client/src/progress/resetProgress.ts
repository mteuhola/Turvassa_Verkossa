import { progressStorageKey } from "./courseProgress.ts";
import { clearPracticePassword } from "./practicePassword.ts";
import { investmentDecisionStorageKey } from "./investmentDecision.ts";

export function resetStoredProgress(
  storage: Pick<Storage, "removeItem" | "setItem">,
) {
  clearPracticePassword();
  storage.removeItem(investmentDecisionStorageKey);
  storage.removeItem("turvassa-verkossa-investment-decision-v2");
  storage.removeItem("turvassa-verkossa-investment-decision-v1");
  storage.setItem(progressStorageKey, "[]");
}
