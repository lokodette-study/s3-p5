import type { HeroWordGroups, NavItem } from "../types/simulator";
import type { ReferenceId } from "./references";

export const landingPageContent = {
  hero: {
    eyebrow: "AI · LÆRING · FRONTEND",
    titleStart: "Hvis AI kan",
    highlight: "kode",
    titleEnd: "for os, hvorfor skal vi så lære det?",
    subtitle:
      "Hvad sker der med vores egen forståelse, når vi overlader både fejlfinding og løsninger til maskinen?",
    description:
      "Når AI overtager programmeringsarbejdet, hvad sker der så med vores egen forståelse?",
  },

  // Ordene i hero-billedet. De placeres tilfældigt i logic/scatterHeroWords.ts
  heroWords: {
    concepts: [
      "COGNITIVE LOAD",
      "OVERLOAD",
      "WORKING MEMORY",
      "HUKOMMELSE",
      "FORSTÅELSE",
      "MENTAL MODEL",
      "OVERBLIK",
      "FOKUS",
      "TÆNKE",
      "LÆRING",
      "KONTROL",
      "FRICTION",
      "BESLUTNING",
      "LOGIK",
      "MØNSTRE",
      "STRUKTUR",
      "DISTRAKTION",
      "INFORMATION",
      "COMPLEXITY",
      "NOISE",
      "KOGNITIV OVERBELASTNING",
      "ARBEJDSHUKOMMELSE",
      "TANKEMYLDER",
      "FORVIRRING",
      "INDSIGT",
      "RÆSONNEMENT",
      "PROBLEMLØSNING",
      "OPMÆRKSOMHED",
      "KOGNITION",
      "AUTOMATISERING",
      "AFHÆNGIGHED",
      "OVERFLADISK",
      "DYBDE",
      "SAMMENHÆNG",
      "KONTEKST",
      "VURDERING",
      "KRITISK SANS",
      "INTUITION",
      "STRESS",
      "FILTER",
      "STØJ",
      "KAOS",
      "BLIND VINKEL",
      "MENTAL TRÆTHED",
      "INTRINSIC LOAD",
      "EXTRANEOUS LOAD",
      "GERMANE LOAD",
      "ATTENTION",
      "RETENTION",
      "COMPREHENSION",
      "COGNITION",
      "NEURAL PATHWAY",
      "SYNAPSE",
      "INFORMATION OVERLOAD",
      "CONTEXT SWITCHING",
      "DECISION FATIGUE",
      "ILLUSION OF COMPETENCE",
      "BLACK BOX",
      "MENTAL EFFORT",
      "SCHEMA",
      "ENCODING",
      "RECALL",
      "BOTTLENECK",
      "INTERFERENCE",
    ],
    tech: [
      "SYNTAX",
      "CONTEXT",
      "HALLUCINATION",
      "PROMPT",
      "TOKEN",
      "ABSTRACTION",
      "DEBUG",
      "REFACTOR",
      "EDGE CASE",
      "STATE",
      "ASYNC",
      "COMPONENT",
      "DOM",
      "API",
      "LOGIC",
      "SYSTEM",
      "KODE",
      "FEJLFINDING",
      "ARKITEKTUR",
      "DEPENDENCY",
      "LLM",
      "CONTEXT WINDOW",
      "TEMPERATURE",
      "EMBEDDINGS",
      "WEIGHTS",
      "NEURAL NETWORK",
      "INFERENCE",
      "LATENCY",
      "AUTOCOMPLETE",
      "COPILOT",
      "AGENT",
      "ALIGNMENT",
      "GROUNDING",
      "TRAINING DATA",
      "PREDICTION",
      "PROBABILITY",
      "SLOP",
      "VIBE CODING",
      "PROMPT ENGINEERING",
      "ZERO-SHOT",
      "TECHNICAL DEBT",
      "BOILERPLATE",
      "LEGACY",
      "SPAGHETTI CODE",
      "SIDE EFFECTS",
      "RACE CONDITION",
      "MEMORY LEAK",
      "CALL STACK",
      "EVENT LOOP",
      "CLOSURE",
      "PROMISE",
      "HYDRATION",
      "RENDER",
      "VIRTUAL DOM",
      "TYPESCRIPT",
      "COMPILER",
      "RUNTIME",
      "EXCEPTION",
      "STACK OVERFLOW",
      "DEPRECATION",
      "ABSTRACTION LEAK",
    ],
    signs: [
      "01001001",
      "10110010",
      "01101",
      "110011",
      "00101110",
      "1001",
      "0101",
      "404",
      "500",
      "NaN",
      "undefined",
      "null",
      "{ }",
      "=>",
      "!==",
      "&&",
      "// TODO",
      "/* ... */",
      "01100001 01101001",
      "10101010",
      "00110011",
      "11100101",
      "01011100",
      "10010110",
      "00011011",
      "0xFF",
      "0x00",
      "0x1A4",
      "[object Object]",
      "ERR_CONNECTION_REFUSED",
      "TypeError",
      "SyntaxError",
      "Segmentation fault",
      "async / await",
      "() => {}",
      "===",
      "??",
      "?.",
      "<div />",
      "git blame",
      "rm -rf",
    ],
  } satisfies HeroWordGroups,

  siteTitle: "AI-playbook",

  skipLink: "Gå til indhold",
  navigationLabel: "Hovednavigation",

  // sectionId = id på sektionen på landingssiden (se LandingPage.tsx)
  navigation: [
    { label: "Problemet", sectionId: "problem" },
    { label: "Cognitive Load", sectionId: "cognitive-load" },
    { label: "AI & Læring", sectionId: "aiLearning" },
  ] satisfies NavItem[],
  simulatorLabel: "Simulator",

  problem: {
    eyebrow: "Problemet",
    title: "Hvad risikerer vi at miste, når AI kan skrive koden for os?",
    subtitle:
      "AI og programmering: Hvad betyder det for din læring?",
    description:
      "En playbook med konkrete trin, prompts og spilleregler, så AI bliver et værktøj i dit workflow – og ikke en genvej, hvor du mister overblikket.",
  },

  cognitiveLoad: {
    eyebrow: "Cognitive Load",
    title: "Kognitiv belastning",
    subtitle: "Hvor meget kan hjernen egentlig håndtere?",
    description:
      "Når vi programmerer, bruger vi arbejdshukommelsen til at forstå, bearbejde og løse problemer. Men hvad sker der, når AI bliver en del af processen?",

    introduction:
      "Når du programmerer, bruger hjernen sin arbejdshukommelse til at forstå information, bearbejde problemer og finde løsninger. Men arbejdshukommelsen har en begrænset kapacitet – lidt ligesom RAM i en computer. Inden for læringsteori skelner man derfor mellem tre forskellige måder, hjernen kan blive belastet på.",


conceptCards: [
  {
    number: "01",
    category: "OPGAVEN",
    title: "Intrinsic Load",
    description:
      "Hvor svær er selve opgaven? Det handler om stoffets kompleksitet og de elementer, du skal forstå på samme tid.",
  },
  {
    number: "02",
    category: "STØJ",
    title: "Extraneous Load",
    description:
      "Støj og forstyrrelser, der bruger mental energi uden at bidrage til din læring.",
  },
  {
    number: "03",
    category: "LÆRING",
    title: "Germane Load",
    description:
      "Mental energi, du bruger på at forstå, forbinde og opbygge ny viden.",
  },
  {
    number: "04",
    category: "HER OG NU",
    title: "Arbejdshukommelse",
    description:
      "Her bearbejder hjernen information. Kapaciteten er begrænset.",
  },
  {
    number: "05",
    category: "VIDEN",
    title: "Langtidshukommelse",
    description:
      "Her lagres viden og mentale skemaer, som du kan trække på senere.",
  },
  {
    number: "06",
    category: "AI & HJERNEN",
    title: "Cognitive Offloading",
    description:
      "Når du overlader mentale opgaver til hjælpemidler som AI.",
  },
],


    types: [
      {
        title: "Intrinsic Load (Selve stoffets sværhedsgrad)",
        description:
          "Det, der naturligt er svært ved opgaven. Eksempel: At forstå logikken i et if/else-statement eller et for-loop.",
      },
      {
        title: "Extraneous Load (Unødig støj)",
        description:
          "Det, der forstyrrer og tager plads uden at hjælpe din læring. Eksempel: En uoverskuelig fejlmeddelelse, manglende semikolon, en dårlig PowerPoint-præsentation eller at kopiere 50 linjer AI-kode, du ikke forstår.",
      },
      {
        title: "Germane Load (Den gode læringsbelastning)",
        description:
          "Den mentale energi, du bruger på at koble ny viden sammen med noget, du allerede ved, så det lagres i langtidshukommelsen.",
      },
    ],

    source:
      "Kilde: Sweller, J. (1988) 'Cognitive Load During Problem Solving: Effects on Learning'. Cognitive Science, 12(2), pp. 257-285. DOI: https://doi.org/10.1207/s15516709cog1202_4",
  },

  
  aiLearning: {
    title: "AI & læring",
    subtitle: "AI kan frigøre mental plads",

    description:
      "AI kan overtage opgaver, der ellers kræver tid og mental energi: skrive kode, finde fejl, forklare begreber og foreslå løsninger. Det giver dig et pusterum og gør det lettere at komme videre, når du sidder fast.",

    sections: [
      {
        title: "Når AI hjælper dig videre",
        text:
          // Tomme linjer (\n\n) giver nye afsnit i kortet
          "Som sparringspartner kan AI forklare en fejlmeddelelse, give eksempler på kode eller bryde en stor opgave ned i mindre trin. Det kan reducere unødig mental belastning (extraneous load) og frigøre plads til at arbejde med selve problemet (Sweller, 1988).\n\nMen AI gør ikke automatisk arbejdet mentalt lettere. I et forsøg med 20 studerende, der læste og forstod Java-kode, var reaktionstiden på et signal undervejs 11,2 % længere, når de brugte AI. Det tyder på ekstra mental bearbejdning, selvom de ikke selv oplevede, at opgaven blev mere belastende (White et al., 2026).",
        // Id'er på de kilder, der vises under "Se kilde" (se references.ts)
        sources: ["sweller1988", "white2026"] satisfies ReferenceId[],
      },
      {
        title: "Når hjælpen overtager læringen",
        text:
          "Hvis AI altid finder fejlen og skriver løsningen, risikerer du at springe de trin over, hvor din forståelse opstår. Når du overlader arbejdet til AI i stedet for selv at undersøge, læse og sammenligne information, kan det føre til overfladisk læring (DM Digi, 2026).\n\nI et forsøg med 52 udviklere, der skulle lære et nyt Python-bibliotek, klarede gruppen, der brugte AI, sig i gennemsnit dårligere i en efterfølgende test uden AI. Resultatet afhang dog af, hvordan AI blev brugt. De deltagere, der selv tænkte med, for eksempel ved at bede om forklaringer, bevarede deres læring. De, der overlod kodningen helt til AI, lærte mindre af biblioteket (Shen og Tamkin, 2026).",
        sources: ["dmDigi2026", "shenTamkin2026"] satisfies ReferenceId[],
      },
      {
        title: "Cognitive Offloading",
        text:
          "Når du overlader mentale opgaver til et eksternt hjælpemiddel, kaldes det cognitive offloading (Risko and Gilbert, 2016). AI kan aflaste din arbejdshukommelse, men kan også flytte dit mentale arbejde fra problemløsning til kontrol og vurdering af AI's svar. Du skal stadig forstå, hvad AI producerer, og kunne vurdere, om løsningen er korrekt.",
        sources: ["riskoGilbert2016"] satisfies ReferenceId[],
      },
    ],

    transition:
      "Spørgsmålet er derfor ikke, om du skal bruge AI, men hvordan du bruger den, så du bevarer forståelsen og kontrollen.",
  },



  // Teaser over knappen: forbinder de tre kort med simulatoren
  simulatorTeaser: {
    title: "Hvad sker der med din belastning?",
    text: "Prøv selv at ændre på opgavens sværhedsgrad, din forhåndsviden og den måde, du bruger AI på. Se, hvordan balancen mellem belastning, læring og kontrol ændrer sig.",
  },

  simulatorButton: "Prøv simulatoren",
};


