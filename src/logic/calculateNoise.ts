import type { NoiseState } from "../types/simulator";
import { NOISE_WEIGHT } from "./constants";

// Tæller hvor mange støjkilder der er slået til, og ganger med vægten
export function calculateNoise(sources: NoiseState): number {
  const activeCount = Object.values(sources).filter(Boolean).length;
  return activeCount * NOISE_WEIGHT;
}
