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
  // Støj + AI's nye arbejdsbyrde.
  // Når AI laver arbejdet, opstår der nyt arbejde: du skal kontrollere, evaluere,
  // skifte kontekst og verificere. Det er ikke nødvendigvis en hjælp.
  const noiseLoad = noise * 0.6;

  let aiOverhead = 0;
  if (aiApproach === "scaffolding") {
    // Sparring kræver lidt mental energi til at vurdere og formulere prompts.
    // Med høj metakognition styrer du det bedre, så byrden falder.
    aiOverhead = aiAssistance * 0.3 * (1 - metacognitionLevel / 150);
  } else if (aiApproach === "displacement") {
    // Når AI laver det meste, skal koden kontrolleres og verificeres.
    // Uden metakognition giver det forvirring og kontekstskift.
    // Med metakognition forsvinder byrden ikke – den bliver til verifikation.
    aiOverhead = aiAssistance * 0.5 * (1 - metacognitionLevel / 200);
  }
  const extraneous = noiseLoad + aiOverhead;

  // TRIN 3: Germane load (dyb læring)
  // Afhænger af aktiv metakognition, opgavens udfordring og om AI bruges til
  // stilladsering frem for overtagelse.
  // Gennemsnittet bruges, så metakognition og udfordring hver især bidrager
  // (før blev de ganget, og så skulle begge være høje for at give læring).
  const learningInput = (metacognitionLevel + taskDifficulty) / 2;
  const germane = learningInput * 0.6 * LEARNING_MULTIPLIER[aiApproach];

  return {
    intrinsic: Math.round(intrinsic),
    extraneous: Math.round(noiseLoad) + Math.round(aiOverhead), // Så delene altid passer med summen
    noiseLoad: Math.round(noiseLoad),
    aiOverhead: Math.round(aiOverhead),
    germane: Math.round(germane),
    totalLoad: Math.round(intrinsic + extraneous + germane),
  };
}
