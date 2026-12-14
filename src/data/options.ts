import type {
  AIApproach,
  NoiseState,
  NoiseType,
  ZoneKey,
} from "../types/simulator";

// Støjkilderne som data – så skal vi kun skrive <label> én gang i JSX
export const NOISE_OPTIONS: { type: NoiseType; label: string }[] = [
  { type: "auditory", label: "Auditiv" },
  { type: "visual", label: "Visuel" },
  { type: "digital", label: "Digital" },
  { type: "cognitive", label: "Kognitiv" },
  { type: "social", label: "Social" },
  { type: "organizational", label: "Organisatorisk" },
  { type: "inner", label: "Indre" },
];

// Startværdi: al støj er slået fra
export const INITIAL_NOISE: NoiseState = {
  auditory: false,
  visual: false,
  digital: false,
  cognitive: false,
  social: false,
  organizational: false,
  inner: false,
};

export const APPROACH_OPTIONS: {
  value: AIApproach;
  label: string;
  description: string;
}[] = [
  {
    value: "resistance",
    label: "Resistance",
    description: "Du arbejder uden AI",
  },
  {
    value: "scaffolding",
    label: "Scaffolding",
    description: "AI hjælper, du tænker selv",
  },
  {
    value: "displacement",
    label: "Displacement",
    description: "AI gør arbejdet for dig",
  },
];

// Tekst til hver zone: hvad betyder det, og hvad kan jeg selv gøre?
export const ZONES: Record<ZoneKey, { label: string; advice: string }> = {
  optimal: {
    label: "Optimal læringszone",
    advice: "Du lærer, og der er plads i hovedet. Fortsæt sådan.",
  },
  overloadedLearning: {
    label: "Lærer, men overbelastet",
    advice:
      "Du lærer, men du er over grænsen. Fjern noget støj, eller del opgaven op i mindre bidder.",
  },
  understimulated: {
    label: "Understimuleret",
    advice:
      "Der sker ikke meget læring. Tag en sværere opgave, eller tænk mere aktivt over, hvad du laver.",
  },
  overloaded: {
    label: "Overbelastet uden læring",
    advice:
      "Der er for meget på én gang. Skru ned for støjen, og brug AI som stillads frem for genvej.",
  },
};
