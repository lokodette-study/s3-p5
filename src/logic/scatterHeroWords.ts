import type { HeroWord, HeroWordGroups } from "../types/simulator";

// Hero-billedet skal ligne rod i hovedet, men det skal være det samme rod
// hver gang siden vises. Derfor bruger vi en "seedet" tilfældighed:
// samme seed giver altid de samme tal (i modsætning til Math.random).
// Ændr tallet for at få et nyt "rod".
const SEED = 2026;

// Ordenes mindste størrelse og spænd (rem)
const SIZE_MIN = 0.6;
const SIZE_RANGE = 0.8;

// Gennemsigtighed: hvide ord og pink ord
const OPACITY_WHITE = 0.15;
const OPACITY_ACCENT = 0.15;

// Tilfældigt tal mellem 0 og 1 (mulberry32)
function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Afrunder til én decimal, så værdierne er pæne at læse i DevTools
function round(value: number): number {
  return Math.round(value * 10) / 10;
}

export function scatterHeroWords(groups: HeroWordGroups): HeroWord[] {
  const random = createRandom(SEED);

  const texts = [...groups.concepts, ...groups.tech, ...groups.signs];

  return texts.map((text) => {
    const accent = random() < 0.25;
    // Helt tilfældig placering: nogle ord klumper, andre står alene
    const x = round(random() * 100);
    const y = round(random() * 100);
    // -90° til 90°: alle retninger, men aldrig på hovedet
    const rotate = Math.round(-90 + random() * 180);
    const size = round(SIZE_MIN + random() * SIZE_RANGE);

    // Hvide ord er svagere end de pink
    const opacity = accent ? OPACITY_ACCENT : OPACITY_WHITE;

    // Bruges ikke, men tallet skal trækkes, så alle ordene efter dette
    // beholder deres placering, størrelse og rotation.
    random();

    return { text, accent, x, y, rotate, size, opacity };
  });
}
