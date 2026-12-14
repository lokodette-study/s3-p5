import type {
  AIApproach,
  CognitiveProfile,
  SimulatorState,
} from "../types/simulator";

// Hvor meget læring (schema-opbygning) hver AI-tilgang giver
const LEARNING_MULTIPLIER: Record<AIApproach, number> = {
  resistance: 1.0,
  scaffolding: 1.2, // Optimal læring!
  displacement: 0.2, // Næsten ingen schema-opbygning
};

export function calculateCognitiveProfile(
  state: SimulatorState,
): CognitiveProfile {
  const {
    taskDifficulty,
    priorKnowledge,
    aiAssistance,
    metacognitionLevel,
    noise,
    aiApproach,
  } = state;

  // TRIN 1: Intrinsic load
  // Forhåndsviden og AI-hjælp gør opgaven lettere at bære
  const schemaFactor = 1 - priorKnowledge / 200;
  const aiRelief = aiApproach === "resistance" ? 1 : 1 - aiAssistance / 200;
  const intrinsic = taskDifficulty * schemaFactor * aiRelief;

  // TRIN 2: Extraneous load
  // Grundstøj + ekstra "kontrol-byrde" ved AI, hvis brugeren ikke styrer den metakognitivt
  let aiFriction = 0;
  if (aiApproach === "scaffolding") {
    // Sparring kræver lidt mental energi til at vurdere og formulere prompts
    aiFriction = aiAssistance * 0.3 * (1 - metacognitionLevel / 150);
  } else if (aiApproach === "displacement") {
    // Ved blind kopiering skaber AI-hallucinationer/kontekstskift stor støj uden metakognition
    aiFriction = aiAssistance * 0.5 * (1 - metacognitionLevel / 100);
  }
  const extraneous = noise * 0.6 + aiFriction;

  // TRIN 3: Germane load (dyb læring)
  // Afhænger af aktiv metakognition og om AI bruges til stilladsering frem for overtagelse
  const germane =
    metacognitionLevel *
    0.6 *
    (taskDifficulty / 100) *
    LEARNING_MULTIPLIER[aiApproach];

  return {
    intrinsic: Math.round(intrinsic),
    extraneous: Math.round(extraneous),
    germane: Math.round(germane),
    totalLoad: Math.round(intrinsic + extraneous + germane),
  };
}
