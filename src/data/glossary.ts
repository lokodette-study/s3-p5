// Alle begreber i simulatoren, samlet i grupper.
// Ret gerne teksterne her – komponenten Glossary.tsx viser dem automatisk.

export interface GlossaryTerm {
  term: string;
  explanation: string;
}

export interface GlossaryGroup {
  title: string;
  terms: GlossaryTerm[];
}

export const GLOSSARY: GlossaryGroup[] = [
  {
    title: "Hukommelsen",
    terms: [
      {
        term: "Arbejdshukommelse",
        explanation:
          "Den del af hukommelsen, du tænker med lige nu. Den kan kun rumme få ting ad gangen, så den bliver hurtigt fyldt.",
      },
      {
        term: "Langtidshukommelse",
        explanation:
          "Her bliver det, du har lært, gemt. Du kan tænke på det som at gå en tur i højt græs: Græsset lægger sig, når du går hen over det, men det rejser sig igen. Jo flere gange du går mellem to punkter, jo mere permanent bliver stien. Du kan også gå nye veje, og igen gælder det: Jo flere gange, jo mere permanente bliver stierne.",
      },
      {
        term: "Skemaer",
        explanation:
          "Mønstre af viden, der hænger sammen. Har du et skema for fx en for-løkke, kan du tænke på den som én ting i stedet for mange små dele. Det frigør plads i arbejdshukommelsen.",
      },
      {
        term: "Indkodning",
        explanation:
          "Når ny viden flyttes fra arbejdshukommelsen til langtidshukommelsen og kobles på dine skemaer. Det kræver plads og ro til at bearbejde det.",
      },
    ],
  },
  {
    title: "Belastning",
    terms: [
      {
        term: "Kognitiv belastning",
        explanation:
          "Hvor hårdt din arbejdshukommelse arbejder. John Swellers Cognitive Load Theory deler belastningen i tre typer: intrinsic, extraneous og germane.",
      },
      {
        term: "Intrinsic load",
        explanation:
          "Opgavens egen sværhed. Den afhænger af, hvor kompleks opgaven er, og hvad du ved i forvejen.",
      },
      {
        term: "Extraneous load",
        explanation:
          "Belastning, der ikke hjælper dig med at lære, fx støj, afbrydelser eller AI-kode, du skal holde styr på. Den vil du gerne have så lav som muligt.",
      },
      {
        term: "Germane load",
        explanation:
          "Den indsats, du bruger på at forstå og bygge skemaer. Det er den gode belastning, der giver læring.",
      },
      {
        term: "Kapacitet",
        explanation:
          "Hvor meget din arbejdshukommelse kan rumme. Går belastningen over, er du overbelastet, og så er der ikke plads til at lære.",
      },
      {
        term: "Desirable difficulties",
        explanation:
          "Robert Bjorks idé om, at lidt udfordring og friktion styrker læringen. Er opgaven for let, lærer du ikke lige så meget.",
      },
    ],
  },
  {
    title: "Dig",
    terms: [
      {
        term: "Forhåndsviden",
        explanation:
          "Det, du allerede kan. Jo flere skemaer du har, jo lettere er det at bære ny viden.",
      },
      {
        term: "Metakognition",
        explanation:
          "At tænke over din egen tænkning: Forstår jeg det her? Kan jeg forklare det med mine egne ord? Hvad mangler jeg?",
      },
    ],
  },
  {
    title: "AI",
    terms: [
      {
        term: "Resistance",
        explanation:
          "Du gør næsten alt arbejdet selv uden AI. Det kræver meget energi. Høj menneskelig involvering. Du læser selv koden og bruger primært AI til at bekræfte det, du selv har forstået.",
      },
      {
        term: "Scaffolding",
        explanation:
          "Balanceret AI-brug. AI er et stillads, der giver overblik og forklarer, men du læser og tænker stadig selv.",
      },
      {
        term: "Displacement",
        explanation:
          "Høj afhængighed af AI. AI's forklaring erstatter din egen læsning, og du risikerer at miste forståelsen af koden.",
      },
      {
        term: "AI's nye arbejdsbyrde",
        explanation:
          "Når AI laver arbejdet, opstår der nyt arbejde: kontrol (hvad har AI ændret?), evaluering (er forslaget godt?), kontekstskift (mellem kode og chat) og verifikation (virker det?).",
      },
    ],
  },
  {
    title: "Støj",
    terms: [
      {
        term: "Støj",
        explanation:
          "Alt omkring dig og inde i dig, der tager opmærksomhed fra opgaven. Simulatoren har 7 typer: auditiv, visuel, digital, kognitiv, social, organisatorisk og indre.",
      },
      {
        term: "Attention residue",
        explanation:
          "Sophie Leroys begreb. Når du bliver afbrudt, bliver en del af opmærksomheden hængende i den forrige opgave. Derfor koster en afbrydelse mere end de sekunder, den varer.",
      },
      {
        term: "Irrelevant speech effect",
        explanation:
          "Tale, du prøver at ignorere, forstyrrer stadig den verbale del af arbejdshukommelsen. Derfor er samtaler værre end andre lyde, når du læser kode.",
      },
    ],
  },
];
