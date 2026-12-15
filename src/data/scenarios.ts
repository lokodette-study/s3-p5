import type { Scenario } from "../types/simulator";
import { INITIAL_NOISE } from "./options";

// Genkendelige situationer for studerende, der lærer at kode.
// Ret gerne tallene og teksterne – kortene opdaterer sig selv.
export const SCENARIOS: Scenario[] = [
  {
    id: "calm",
    icon: "☕",
    title: "Rolig dag med ny opgave",
    description: "Du har ro, og AI forklarer, når du sidder fast.",
    settings: {
      taskDifficulty: 55,
      priorKnowledge: 40,
      aiAssistance: 35,
      metacognitionLevel: 70,
      aiApproach: "scaffolding",
      noiseSources: { ...INITIAL_NOISE },
    },
  },
  {
    id: "livecoding",
    icon: "🏫",
    title: "Livekodning i klassen",
    description: "Du skal følge underviserens kode og selv skrive den samtidig.",
    settings: {
      taskDifficulty: 65,
      priorKnowledge: 25,
      aiAssistance: 0,
      metacognitionLevel: 45,
      aiApproach: "resistance",
      noiseSources: { ...INITIAL_NOISE, auditory: true, social: true, organizational: true },
    },
  },
  {
    id: "late-night",
    icon: "🌙",
    title: "Alene med ChatGPT kl. 23",
    description: "Deadline i morgen. AI skriver koden, og du kopierer den ind.",
    settings: {
      taskDifficulty: 70,
      priorKnowledge: 20,
      aiAssistance: 85,
      metacognitionLevel: 20,
      aiApproach: "displacement",
      noiseSources: { ...INITIAL_NOISE, inner: true, digital: true },
    },
  },
  {
    id: "group",
    icon: "💬",
    title: "Gruppearbejde, Discord åben",
    description: "I koder sammen, mens beskeder og spørgsmål tikker ind.",
    settings: {
      taskDifficulty: 50,
      priorKnowledge: 40,
      aiAssistance: 40,
      metacognitionLevel: 50,
      aiApproach: "scaffolding",
      noiseSources: { ...INITIAL_NOISE, digital: true, social: true, visual: true },
    },
  },
];
