import { GLOSSARY } from "../data/glossary";

// Alle begreber i grupper. Klik på et ord for at se forklaringen.
// <details> og <summary> er HTML-elementer, der kan foldes ud af sig selv –
// så vi behøver ingen useState her, og det virker også med tastatur.
export function Glossary() {
  return (
    <section className="glossary container" id="begreber" aria-labelledby="begreber-titel">
      <h2 id="begreber-titel" className="glossary__title">
        Begreber
      </h2>
      <p className="glossary__intro">Klik på et ord for at se, hvad det betyder.</p>

      <div className="glossary__groups">
        {GLOSSARY.map((group) => (
          <div key={group.title} className="glossary__group">
            <h3 className="glossary__group-title">{group.title}</h3>

            {group.terms.map((item) => (
              <details key={item.term} className="glossary__item">
                <summary className="glossary__term">{item.term}</summary>
                <p className="glossary__explanation">{item.explanation}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
