import type { CognitiveProfile, ZoneKey } from "../types/simulator";
import { LEARNING_THRESHOLD, WORKING_MEMORY_CAPACITY } from "./constants";

// Kvadrant: belastning (x) og læring (y)
export function getLearningZone(profile: CognitiveProfile): ZoneKey {
  const isOverloaded = profile.totalLoad > WORKING_MEMORY_CAPACITY;
  const isLearning = profile.germane > LEARNING_THRESHOLD;

  if (isLearning) {
    return isOverloaded ? "overloadedLearning" : "optimal";
  }
  return isOverloaded ? "overloaded" : "understimulated";
}
