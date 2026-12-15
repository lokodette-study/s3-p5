interface AiWorkloadProps {
  aiOverhead: number; // AI's nye arbejdsbyrde fra beregningen
}

// De fire slags arbejde, der opstår, når AI laver arbejdet for dig
const AI_WORK = [
  { name: "Kontrol", description: "Holde styr på, hvad AI har ændret" },
  { name: "Evaluering", description: "Vurdere, om forslaget er godt" },
  { name: "Kontekstskift", description: "Skifte mellem din kode og AI-chatten" },
  { name: "Verifikation", description: "Teste, at koden faktisk virker" },
];

// Fold-ud: AI fjerner ikke kun arbejde – den skaber også nyt
export function AiWorkload({ aiOverhead }: AiWorkloadProps) {
  // Ingen AI-byrde (fx ved resistance eller 0 % AI-hjælp) = ingen fold-ud
  if (aiOverhead === 0) return null;

  return (
    <details className="disclosure">
      <summary className="disclosure__summary">
        <span>AI giver dig også nyt arbejde</span>
        <span className="disclosure__value">{aiOverhead}</span>
      </summary>
      <div className="disclosure__body">
        <p>Når AI laver arbejdet, er det ikke nødvendigvis en hjælp. Der opstår nyt arbejde:</p>
        <dl className="disclosure__defs">
          {AI_WORK.map((work) => (
            <div key={work.name}>
              <dt>{work.name}</dt>
              <dd>{work.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
}
