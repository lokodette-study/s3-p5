import type {
  CognitiveProfile,
  NoiseOption,
  SimulatorState,
  ZoneKey,
} from "../types/simulator";

// Alt det, en regel kan kigge på for at afgøre, om den passer
export interface FeedbackInput {
  state: SimulatorState; // Dine indstillinger
  profile: CognitiveProfile; // De udregnede tal
  zone: ZoneKey; // Hvilken zone du er i
  activeNoise: NoiseOption[]; // De støjkilder, der er slået til
}

// "praise" = et godt valg, du har truffet. "advice" = et råd til, hvad du kan gøre.
export type FeedbackType = "praise" | "advice";

// Én regel = hvornår den gælder + hvad der skal stå
export interface FeedbackRule {
  type: FeedbackType;
  zones: ZoneKey[]; // I hvilke zoner må reglen vises?
  applies: (input: FeedbackInput) => boolean; // Passer den til indstillingerne?
  message: (input: FeedbackInput) => string; // Teksten (kan bruge tallene)
}

// Små hjælpere, så reglerne er lettere at læse
const OVERLOADED: ZoneKey[] = ["overloaded", "overloadedLearning"];
const NOT_LEARNING: ZoneKey[] = ["understimulated", "overloaded"];
const ALL_ZONES: ZoneKey[] = [
  "optimal",
  "overloadedLearning",
  "understimulated",
  "overloaded",
];

// Laver "auditiv, digital og social" ud fra en liste
function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} og ${items[items.length - 1]}`;
}

// Finder den støjkilde, der vejer tungest
function getWorstNoise(noises: NoiseOption[]): NoiseOption {
  return noises.reduce((worst, noise) => (noise.weight > worst.weight ? noise : worst));
}

// Reglerne står i prioriteret rækkefølge: de første vinder.
// Der vises højst 2 gode valg og 3 råd ad gangen.
export const FEEDBACK_RULES: FeedbackRule[] = [
  // ---------- Når du er overbelastet ----------
  {
    type: "advice",
    zones: OVERLOADED,
    applies: ({ activeNoise, profile }) =>
      activeNoise.length > 0 && profile.extraneous >= 15,
    message: ({ activeNoise }) => {
      const worst = getWorstNoise(activeNoise);

      if (activeNoise.length === 1) {
        return `${worst.label} støj tager plads fra opgaven. ${worst.advice}`;
      }
      const names = joinList(activeNoise.map((noise) => noise.label)).toLowerCase();
      return `Du har ${activeNoise.length} slags støj slået til (${names}). Start med ${worst.label.toLowerCase()} støj, som fylder mest: ${worst.advice}`;
    },
  },
  {
    type: "advice",
    zones: OVERLOADED,
    applies: ({ state, profile }) =>
      profile.intrinsic >= 45 && state.priorKnowledge < 40,
    message: () =>
      "Opgaven er svær i forhold til det, du ved i forvejen. Del den op i mindre bidder, eller kig på et lignende eksempel først.",
  },
  {
    type: "advice",
    zones: OVERLOADED,
    applies: ({ state }) =>
      state.aiApproach === "resistance" && state.taskDifficulty >= 70,
    message: () =>
      "Du løser en svær opgave helt uden AI. Brug AI som sparring til at få overblik over strukturen, så du ikke skal holde det hele i hovedet selv.",
  },

  // ---------- AI, der overtager ----------
  {
    type: "advice",
    zones: ALL_ZONES,
    applies: ({ state, profile }) =>
      profile.aiOverhead >= 12 &&
      // Den næste regel dækker allerede displacement uden metakognition
      !(state.aiApproach === "displacement" && state.metacognitionLevel < 50),
    message: ({ profile }) =>
      `AI laver meget af arbejdet, men det er ikke nødvendigvis en hjælp. Du får en ny arbejdsbyrde: kontrol, evaluering, kontekstskift og verifikation. Den fylder ${profile.aiOverhead} i din arbejdshukommelse. Bed AI om mindre bidder ad gangen, så du kan følge med.`,
  },
  {
    type: "advice",
    zones: ALL_ZONES,
    applies: ({ state }) =>
      state.aiApproach === "displacement" &&
      state.aiAssistance >= 50 &&
      state.metacognitionLevel < 50,
    message: () =>
      "AI laver meget af arbejdet, og du tjekker det ikke rigtig. Så bruger du kræfter på kode, du ikke forstår. Læs AI's svar igennem, og forklar det med dine egne ord.",
  },
  {
    type: "advice",
    zones: NOT_LEARNING,
    applies: ({ state }) => state.aiApproach === "displacement",
    message: () =>
      "Når AI tænker for dig, dannes der næsten ingen nye skemaer. Skift til scaffolding: bed AI om at forklare i stedet for at løse.",
  },

  // ---------- Når der ikke sker læring ----------
  {
    type: "advice",
    zones: NOT_LEARNING,
    applies: ({ state }) => state.metacognitionLevel < 40,
    message: () =>
      "Du tjekker ikke rigtig, om du forstår det, du laver. Stop op en gang imellem, og forklar koden for dig selv.",
  },
  {
    type: "advice",
    zones: ["understimulated"],
    applies: ({ state }) => state.taskDifficulty < 35,
    message: () =>
      "Opgaven er let for dig. Prøv en udvidelse eller en variation, der presser dig lidt. Det er udfordringen, der danner nye forbindelser i dine skemaer.",
  },
  {
    type: "advice",
    zones: ["understimulated"],
    applies: ({ state }) =>
      state.priorKnowledge >= 70 && state.taskDifficulty < 60,
    message: () =>
      "Du kender stoffet godt. Det er et godt tidspunkt at tage fat på noget nyt.",
  },

  // ---------- Gode valg (ros) ----------
  {
    type: "praise",
    zones: ["optimal", "overloadedLearning"],
    applies: ({ state }) =>
      state.aiApproach === "scaffolding" && state.metacognitionLevel >= 60,
    message: () =>
      "Du bruger AI som stillads og tænker samtidig selv med. Det er den kombination, der giver mest læring og skaber nye forbindelser i dine skemaer.",
  },
  {
    type: "praise",
    zones: ["optimal", "overloadedLearning"],
    applies: ({ state }) =>
      state.aiApproach === "resistance" && state.metacognitionLevel >= 60,
    message: () =>
      "Du arbejder selv og tjekker løbende din forståelse. Det giver solid læring, fordi du selv bygger skemaerne op.",
  },
  {
    type: "praise",
    zones: ["optimal"],
    applies: ({ activeNoise }) => activeNoise.length === 0,
    message: () =>
      "Du har ingen støj omkring dig, så hele din arbejdshukommelse kan bruges på opgaven.",
  },
  {
    type: "praise",
    zones: ["optimal", "overloadedLearning"],
    applies: ({ state }) =>
      state.priorKnowledge >= 50 && state.taskDifficulty >= 50,
    message: () =>
      "Du bygger videre på noget, du allerede kender. Det gør det lettere at koble det nye på.",
  },

  // ---------- Råd, når det går godt ----------
  {
    type: "advice",
    zones: ["optimal"],
    applies: ({ profile }) => profile.totalLoad >= 85,
    message: ({ profile, activeNoise }) =>
      activeNoise.length > 0
        ? `Du er tæt på grænsen (${profile.totalLoad} %). ${getWorstNoise(activeNoise).label} støj fylder mest: ${getWorstNoise(activeNoise).advice}`
        : `Du er tæt på grænsen (${profile.totalLoad} %). Hold støjen nede, så du ikke tipper over. Og husk pauserne, så det nye kan nå at sætte sig fast i langtidshukommelsen.`,
  },
  {
    type: "advice",
    zones: ["optimal"],
    applies: ({ profile, activeNoise }) =>
      activeNoise.length > 0 && profile.totalLoad < 85,
    message: ({ activeNoise }) =>
      `${getWorstNoise(activeNoise).label} støj tager lidt plads fra opgaven. ${getWorstNoise(activeNoise).advice}`,
  },
  {
    type: "advice",
    zones: ["optimal"],
    applies: ({ profile }) => profile.totalLoad < 65,
    message: () =>
      "Der er stadig god plads i hovedet. Du kan godt tage en lidt sværere opgave, for det er udfordringen og den gode friktion, der danner nye forbindelser i dine skemaer. Er det for let, lærer du ikke lige så meget.",
  },
  {
    type: "advice",
    zones: ["optimal"],
    applies: ({ state }) =>
      state.aiApproach === "resistance" && state.taskDifficulty >= 50,
    message: () =>
      "Hvis du sidder fast, så brug AI som sparring til at få overblik. Det sparer kræfter, du kan bruge på at forstå.",
  },
  {
    type: "advice",
    zones: ["optimal"],
    applies: ({ profile }) => profile.totalLoad >= 65 && profile.totalLoad < 85,
    message: () =>
      "Tag en kort pause en gang imellem, så det nye kan nå at sætte sig fast i langtidshukommelsen.",
  },
];
