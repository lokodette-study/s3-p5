import { SCENARIOS } from "../data/scenarios";
import type { Scenario, Settings } from "../types/simulator";

// Er to sæt indstillinger helt ens? (inkl. alle støjkilder)
function isSameSettings(a: Settings, b: Settings): boolean {
  const sameNoise = Object.keys(a.noiseSources).every(
    (key) =>
      a.noiseSources[key as keyof Settings["noiseSources"]] ===
      b.noiseSources[key as keyof Settings["noiseSources"]],
  );

  return (
    sameNoise &&
    a.taskDifficulty === b.taskDifficulty &&
    a.priorKnowledge === b.priorKnowledge &&
    a.aiAssistance === b.aiAssistance &&
    a.metacognitionLevel === b.metacognitionLevel &&
    a.aiApproach === b.aiApproach
  );
}

// Finder den situation, der passer præcist til dine indstillinger.
// Ændrer du noget selv, passer ingen – og så returneres undefined.
// (Det er "afledt state": vi gemmer det ikke, vi regner det ud.)
export function findScenario(settings: Settings): Scenario | undefined {
  return SCENARIOS.find((scenario) => isSameSettings(scenario.settings, settings));
}
