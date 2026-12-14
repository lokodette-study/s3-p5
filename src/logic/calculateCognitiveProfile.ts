import type { SimulatorState, CognitiveProfile } from "../types/simulator";

export function calculateCognitiveProfile(
  state: SimulatorState,
): CognitiveProfile {

  // TRIN 1: Intrinsic load (Blå søjle)
  const schemaFactor = 1 - state.priorKnowledge / 200;
  const aiRelief =
    state.aiApproach === "resistance"
    
      ? 1 // Ingen AI-aflastning ved resistance
      : 1 - state.aiAssistance / 200;

  const intrinsic = state.taskDifficulty * schemaFactor * aiRelief;

  // TRIN 2: Extraneous load (Orange søjle)
  // Grundstøj + ekstra "kontrol-byrde" ved AI, hvis brugeren ikke styrer den metakognitivt
  let aiFriction = 0;
  if (state.aiApproach === "scaffolding") {
    // Sparring kræver lidt mental energi til at vurdere og formulere prompts
    aiFriction =
      state.aiAssistance * 0.3 * (1 - state.metacognitionLevel / 150);
  } else if (state.aiApproach === "displacement") {
    // Ved blind kopiering skaber AI-hallucinationer/kontekstskift stor støj uden metakognition
    aiFriction =
      state.aiAssistance * 0.5 * (1 - state.metacognitionLevel / 100);
  }
  const extraneous = state.noise * 0.6 + aiFriction;

  // TRIN 3: Germane load (Grøn søjle - dyb læring)
  // Afhænger af aktiv metakognition og om AI bruges til stilladsering frem for overtagelse
  let learningMultiplier = 1.0;
  if (state.aiApproach === "scaffolding") learningMultiplier = 1.2; // Optimal læring!
  if (state.aiApproach === "displacement") learningMultiplier = 0.2; // Næsten ingen schema-opbygning

  const germane =
    state.metacognitionLevel *
    0.6 *
    (state.taskDifficulty / 100) *
    learningMultiplier;

  // Samlet belastning (loft på fx 100 i visualiseringen)
  const totalLoad = Math.round(intrinsic + extraneous + germane);

  return {
    intrinsic: Math.round(intrinsic),
    extraneous: Math.round(extraneous),
    germane: Math.round(germane),
    totalLoad,
  };
}
