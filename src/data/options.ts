import type {
  AIApproach,
  NoiseOption,
  NoiseState,
  ZoneKey,
} from "../types/simulator";

// Støjkilderne som data – så skal vi kun skrive <label> én gang i JSX.
// weight: hvor meget hver type fylder. Digital, kognitiv og indre støj vejer mest,
// fordi de øger den mentale arbejdsbyrde mest under programmering.
export const NOISE_OPTIONS: NoiseOption[] = [
  {
    type: "auditory",
    label: "Auditiv",
    weight: 15,
    examples: [
      "Samtaler i lokalet",
      "Baggrundsmusik",
      "Notifikationslyde",
      "Tastaturklik og andre lyde",
      "Underviserens tale, mens du forsøger at kode",
    ],
    advice:
      "Brug høretelefoner, eller find et stillere sted. Musik uden tekst forstyrrer mindre end tale.",
  },
  {
    type: "visual",
    label: "Visuel",
    weight: 10,
    examples: [
      "Mange åbne faner og vinduer",
      "Pop-up-beskeder",
      "Bevægelser i omgivelserne",
      "For mange elementer på skærmen",
      "Lange og uoverskuelige kodefiler",
    ],
    advice:
      "Luk de faner og vinduer, du ikke bruger, og del lange kodefiler op.",
  },
  {
    type: "digital",
    label: "Digital",
    weight: 20,
    examples: [
      "Notifikationer fra Teams og Discord",
      "Beskeder og e-mails",
      "AI-forslag og automatiske kodeforslag",
      "Fejlmeddelelser",
      "Skift mellem VS Code, browser, Figma og andre værktøjer",
    ],
    advice:
      "Slå notifikationer fra i Teams og Discord, mens du koder, og brug så få programmer ad gangen som muligt.",
  },
  {
    type: "cognitive",
    label: "Kognitiv",
    weight: 20,
    examples: [
      "Mange informationer på én gang",
      "Flere opgaver, der kræver opmærksomhed",
      "At skulle huske flere instruktioner samtidig",
      "Uklare opgavebeskrivelser",
      "At miste overblikket over kodens sammenhæng",
      "At skulle forstå AI-genereret kode",
    ],
    advice:
      "Del opgaven op i små trin, og tag ét ad gangen. Bed AI om at forklare koden linje for linje.",
  },
  {
    type: "social",
    label: "Social",
    weight: 12,
    examples: [
      "Andre studerendes spørgsmål",
      "Afbrydelser fra medstuderende",
      "Beskeder i studiegrupper",
      "Underviseren stiller spørgsmål under kodning",
      "Samtaler og jokes i undervisningen",
    ],
    advice:
      "Aftal med de andre, hvornår du kan forstyrres. Høretelefoner kan være et signal.",
  },
  {
    type: "organizational",
    label: "Organisatorisk",
    weight: 18,
    examples: [
      "Pludselige ændringer i undervisningen",
      "Nye opgaver midt i en igangværende opgave",
      "Uklare instruktioner",
      "Installation af nye programmer undervejs",
      "At skulle følge med i underviserens livekodning samtidig med selv at kode",
    ],
    advice:
      "Når en ny opgave dukker op, så skriv kort ned, hvor du er nået til, før du skifter.",
  },
  {
    type: "inner",
    label: "Indre",
    weight: 20,
    examples: [
      "Tankemylder",
      "Bekymringer om at komme bagud",
      "Frustration over fejl",
      "Usikkerhed om, hvordan opgaven skal løses",
      "Mental træthed",
      "At miste koncentrationen og skulle finde tilbage til opgaven",
    ],
    advice: "Skriv tankerne ned, og tag en pause.",
  },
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
  description: string; // Vises altid under knappen
  details: string[]; // Vises under knapperne for den valgte tilgang
}[] = [
  {
    value: "resistance",
    label: "Resistance",
    description: "Høj menneskelig involvering",
    details: [
      "Du læser selv koden.",
      "Du bruger primært AI til at bekræfte det, du selv har forstået.",
      "Du bevarer kontrollen.",
    ],
  },
  {
    value: "scaffolding",
    label: "Scaffolding",
    description: "Balanceret AI-brug",
    details: [
      "AI giver dig et overblik over kodens struktur.",
      "Du læser stadig selv koden.",
      "AI fungerer som støtte til din forståelse.",
    ],
  },
  {
    value: "displacement",
    label: "Displacement",
    description: "Høj afhængighed af AI",
    details: [
      "Du skimmer koden.",
      "AI's forklaring erstatter din egen læsning.",
      "Du risikerer at miste forståelsen af den faktiske kode.",
    ],
  },
];

// Tekst til hver zone:
// summary = hvad zonen betyder (vises altid)
// fallback = råd, der bruges, hvis ingen af reglerne i feedbackRules.ts passer
export const ZONES: Record<
  ZoneKey,
  { label: string; summary: string; fallback: string }
> = {
  optimal: {
    label: "Optimal læringszone",
    summary: "Du lærer, og der er stadig plads i hovedet.",
    fallback: "Fortsæt sådan.",
  },
  overloadedLearning: {
    label: "Lærer, men overbelastet",
    summary: "Du lærer, men din arbejdshukommelse er over grænsen.",
    fallback: "Del opgaven op i mindre bidder, så du ikke skal holde det hele i hovedet på én gang.",
  },
  understimulated: {
    label: "Understimuleret",
    summary: "Der er plads i hovedet, men der sker ikke meget læring.",
    fallback: "Tag en lidt sværere opgave, eller tænk mere aktivt over, hvad du laver.",
  },
  overloaded: {
    label: "Overbelastet uden læring",
    summary: "Din arbejdshukommelse er fyldt, og der er ikke plads til at lære.",
    fallback: "Skru ned for det, der fylder, før du går videre.",
  },
};
