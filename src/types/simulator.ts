// De tre måder at bruge AI på (fra høj til lav menneskelig involvering)
export type AIApproach = "resistance" | "scaffolding" | "displacement";

// De syv typer støj, brugeren kan slå til og fra
export type NoiseType =
  | "auditory"
  | "visual"
  | "digital"
  | "cognitive"
  | "social"
  | "organizational"
  | "inner";

// Én true/false-værdi pr. støjtype, fx { auditory: true, visual: false, ... }
export type NoiseState = Record<NoiseType, boolean>;

// De fire zoner i kvadranten (belastning × læring)
export type ZoneKey =
  | "optimal"
  | "overloadedLearning"
  | "understimulated"
  | "overloaded";

// Selve de tre søjler i arbejdshukommelsen (#teori: Sweller)
export interface CognitiveProfile {
  intrinsic: number; // Opgavens kompleksitet vs. forhåndsviden/AI-støtte
  extraneous: number; // Støj, kontekstskift, kontrol og dual-task
  germane: number; // Aktiv bearbejdning og opbygning af schemas
  totalLoad: number; // Samlet belastning op mod arbejdshukommelsens loft
}

// De indstillinger, brugeren kan justere i simulatoren
export interface SimulatorState {
  taskDifficulty: number; // 0 - 100: Hvor kompliceret er selve opgaven?
  priorKnowledge: number; // 0 - 100: Hvor meget forhåndsviden / schemas har brugeren?
  aiAssistance: number; // 0 - 100: Hvor meget hjælper / overtager AI?
  metacognitionLevel: number; // 0 - 100: Hvor aktivt vurderer, forstår og tjekker brugeren?
  noise: number; // 0 - 105: Samlet støj (7 kilder × 15)
  aiApproach: AIApproach; // Hvilken af de tre hovedtilstande er aktiv?
}
