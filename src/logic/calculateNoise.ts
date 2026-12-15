import { NOISE_OPTIONS } from "../data/options";
import type { NoiseState } from "../types/simulator";
import { NOISE_COMBO_PENALTY } from "./constants";

// Lægger vægten af de aktive støjkilder sammen
// + et tillæg for hver ekstra kilde, fordi flere kilder giver flere skift
export function calculateNoise(sources: NoiseState): number {
  const active = NOISE_OPTIONS.filter((option) => sources[option.type]);

  const weightSum = active.reduce((sum, option) => sum + option.weight, 0);
  const extraSources = Math.max(active.length - 1, 0);

  return weightSum + extraSources * NOISE_COMBO_PENALTY;
}
