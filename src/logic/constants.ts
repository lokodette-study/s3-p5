// Samlet ét sted, så tallene ikke gemmer sig rundt omkring i koden

// Arbejdshukommelsens loft – over dette er man overbelastet
export const WORKING_MEMORY_CAPACITY = 100;

// Hvor højt bægeret går – så man kan se overløbet over kapaciteten
export const CHART_MAX = 150;

// Germane load over dette tal tæller som "læring"
export const LEARNING_THRESHOLD = 25; // Sænket fra 30

// Ekstra støj for hver kilde ud over den første (flere kilder = flere skift)
export const NOISE_COMBO_PENALTY = 5;

// Så meget germane load skal der til, før hele det nye skema er vokset frem
export const GERMANE_FOR_FULL_NETWORK = 60;
