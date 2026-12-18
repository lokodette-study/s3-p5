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

// Alt, vi ved om én støjtype
export interface NoiseOption {
  type: NoiseType;
  label: string; // Navnet på chippen
  weight: number; // Hvor meget den fylder (jo højere, jo værre)
  examples: string[]; // Hvad dækker den over?
  advice: string; // Hvad kan du gøre ved den?
}

// De fire zoner i kvadranten (belastning × læring)
export type ZoneKey =
  | "optimal"
  | "overloadedLearning"
  | "understimulated"
  | "overloaded";

// Selve de tre søjler i arbejdshukommelsen (#teori: Sweller)
export interface CognitiveProfile {
  intrinsic: number; // Opgavens kompleksitet vs. forhåndsviden/AI-støtte
  extraneous: number; // Støj + AI's nye arbejdsbyrde (samlet)
  noiseLoad: number; // Den del af extraneous, der kommer fra støj
  aiOverhead: number; // Den del af extraneous, der kommer fra AI: kontrol, evaluering, kontekstskift og verifikation
  germane: number; // Aktiv bearbejdning og opbygning af schemas
  totalLoad: number; // Samlet belastning op mod arbejdshukommelsens loft
}

// De indstillinger, brugeren kan justere i simulatoren
export interface SimulatorState {
  taskDifficulty: number; // 0 - 100: Hvor kompliceret er selve opgaven?
  priorKnowledge: number; // 0 - 100: Hvor meget forhåndsviden / schemas har brugeren?
  aiAssistance: number; // 0 - 100: Hvor meget hjælper / overtager AI?
  metacognitionLevel: number; // 0 - 100: Hvor aktivt vurderer, forstår og tjekker brugeren?
  noise: number; // 0 - 145: Samlet vægtet støj + tillæg for flere kilder
  aiApproach: AIApproach; // Hvilken af de tre hovedtilstande er aktiv?
}

// Alt det, du kan stille på i simulatoren – samlet i ét objekt,
// så en situation kan sætte det hele på én gang
export interface Settings {
  taskDifficulty: number;
  priorKnowledge: number;
  aiAssistance: number;
  metacognitionLevel: number;
  aiApproach: AIApproach;
  noiseSources: NoiseState;
}

// En genkendelig situation, der stiller alle indstillinger
export interface Scenario {
  id: string;
  icon: string; // Lille ikon (emoji) på chippen
  title: string;
  description: string;
  settings: Settings;
}

//Breadcrumbs
// De sider, appen kan vise
export type Page = "landing" | "simulator" | "glossary";

// Id'erne på sektionerne på landingssiden (bruges af menuen og scroll)
export type SectionId = "problem" | "cognitive-load" | "aiLearning";

export type NavItem = { label: string; sectionId: SectionId };

// Ordene i hero-billedet, som de står i landingPageContent.ts
export type HeroWordGroups = {
  concepts: string[]; // cognitive load og læring
  tech: string[]; // AI, frontend og kode
  signs: string[]; // binære tal, fejlkoder og tegn
};

// Ét ord med tilfældig placering (beregnet i logic/scatterHeroWords.ts)
export type HeroWord = {
  text: string;
  accent: boolean;
  x: number; // procent fra venstre
  y: number; // procent fra toppen
  rotate: number; // grader, aldrig på hovedet
  size: number; // rem
  opacity: number;
};
