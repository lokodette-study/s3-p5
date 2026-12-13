
// De tre måder at bruge AI på (fra høj til lav menneskelig involvering)
export type AIApproach = "resistance" | "scaffolding" | "displacement";

// Selve de tre søjler i arbejdshukommelsen (#teori: Sweller)
export interface CognitiveProfile {
  intrinsic: number; // Blå søjle: opgavens kompleksitet vs. forhåndsviden/AI-støtte
  extraneous: number; // Orange søjle: støj, kontekstskift, kontrol og dual-task
  germane: number; // Grøn søjle: aktiv bearbejdning og opbygning af schemas
  totalLoad: number; // Samlet belastning op mod arbejdshukommelsens loft
}

// De indstillinger, brugeren kan justere i simulatoren
export interface SimulatorState {
  taskDifficulty: number; // 0 - 100: Hvor kompliceret er selve opgaven?
  priorKnowledge: number; // 0 - 100: Hvor meget forhåndsviden / schemas har brugeren?
  aiAssistance: number; // 0 - 100: Hvor meget hjælper / overtager AI?
  metacognitionLevel: number; // 0 - 100: Hvor aktivt vurderer, forstår og tjekker brugeren?
  noise: number; // 0 - 100: Afbrydelser, tidspres eller rod
  aiApproach: AIApproach; // Hvilken af de tre hovedtilstande er aktiv?
}
