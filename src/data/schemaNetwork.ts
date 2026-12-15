// Prikkerne og stregerne i langtidshukommelsens skema-netværk.
// x og y er positioner i SVG'ens koordinatsystem (viewBox -40 0 280 260).

export interface SchemaNode {
  x: number;
  y: number;
}

// De første 6 prikker er "det du ved i forvejen" (forhåndsviden).
// De næste 6 er "ny læring" – de tændes i den rækkefølge, de står her.
export const KNOWN_NODES: SchemaNode[] = [
  { x: 140, y: 190 },
  { x: 105, y: 170 },
  { x: 175, y: 165 },
  { x: 120, y: 215 },
  { x: 165, y: 215 },
  { x: 95, y: 130 },
];

export const NEW_NODES: SchemaNode[] = [
  { x: 140, y: 135 },
  { x: 185, y: 125 },
  { x: 110, y: 95 },
  { x: 170, y: 85 },
  { x: 140, y: 55 },
  { x: 200, y: 165 },
];

// Alle prikker i én liste: index 0-5 = kendte, 6-11 = nye
export const ALL_NODES: SchemaNode[] = [...KNOWN_NODES, ...NEW_NODES];

// Stregerne mellem prikkerne – hvert par er [fra-index, til-index]
export const SCHEMA_LINKS: [number, number][] = [
  // Forbindelser i det kendte skema
  [0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 3], [2, 4],
  // Ny læring, der kobler sig på det kendte og på hinanden
  [6, 1], [6, 2], [7, 2], [7, 6], [8, 5], [8, 6],
  [9, 6], [9, 7], [10, 8], [10, 9], [11, 2], [11, 7],
];
