// Alle kilder, der vises under "Se kilde" på landingssiden.
// Oplysningerne er hentet fra kildelisten i projektbeskrivelsen (afsnit 17).
// Ret gerne teksterne her – komponenten SourceList.tsx viser dem automatisk.
//
// Format (Coventry-Harvard):
//   Forfatter(e) (år) 'Titel'. Tidsskrift, detaljer. DOI/Tilgængelig på: link (Tilgået: dato).

export interface Reference {
  authors: string;
  year: string;
  title: string;
  journal?: string; // vises i kursiv
  details?: string; // fx "12(2), pp. 257-285" eller "arXiv:2611.12019"
  linkKind: "doi" | "url";
  url: string;
  accessed?: string; // kun for kilder på nettet
  note?: string; // kort kommentar om kildens art
}

// Id'erne bruges på kortene i landingPageContent.ts
export type ReferenceId =
  | "sweller1988"
  | "white2026"
  | "dmDigi2026"
  | "shenTamkin2026"
  | "riskoGilbert2016";

export const REFERENCES: Record<ReferenceId, Reference> = {
  sweller1988: {
    authors: "Sweller, J.",
    year: "1988",
    title: "Cognitive Load During Problem Solving: Effects on Learning",
    journal: "Cognitive Science",
    details: "12(2), pp. 257-285",
    linkKind: "doi",
    url: "https://doi.org/10.1207/s15516709cog1202_4",
  },

  white2026: {
    authors: "White et al.",
    year: "2026",
    title:
      "Feeling Easier, Working Harder: Cognitive Load in AI-Assisted Code Comprehension",
    details: "arXiv:2611.12019",
    linkKind: "url",
    url: "https://arxiv.org/abs/2611.12019",
    accessed: "8. december 2026",
    note: "Preprint.",
  },

  dmDigi2026: {
    authors: "DM Digi",
    year: "2026",
    title: "Pas på din hjerne, når du bruger AI",
    details: "16. juni",
    linkKind: "url",
    url: "https://dm.dk/digi/artikler/ai/miniguide-pas-paa-din-hjerne-naar-du-bruger-ai/",
    accessed: "8. december 2026",
    note: "Supplerende perspektiv, ikke et forskningsstudie. DM Digi gengiver forsker Nanna Inies perspektiver på AI og risikoen for overfladisk læring og tab af færdigheder.",
  },

  shenTamkin2026: {
    authors: "Shen, J.H. and Tamkin, A.",
    year: "2026",
    title: "How AI Impacts Skill Formation",
    details: "arXiv:2601.20245",
    linkKind: "url",
    url: "https://arxiv.org/abs/2601.20245",
    accessed: "8. december 2026",
    note: "Preprint.",
  },

  riskoGilbert2016: {
    authors: "Risko, E.F. and Gilbert, S.J.",
    year: "2016",
    title: "Cognitive Offloading",
    journal: "Trends in Cognitive Sciences",
    details: "20(9), pp. 676-688",
    linkKind: "doi",
    url: "https://doi.org/10.1016/j.tics.2016.07.002",
  },
};

// Faste tekster i kildeafdelingen
export const REFERENCE_TEXTS = {
  toggle: "Se kilde",
  doi: "DOI:",
  url: "Tilgængelig på:",
  accessed: "Tilgået:",
  newTab: "(åbner i ny fane)",
};
