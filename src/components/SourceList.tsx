import { REFERENCES, REFERENCE_TEXTS } from "../data/references";
import type { ReferenceId } from "../data/references";

// Udfoldelig kildeafdeling nederst i et kort ("Se kilde").
// <details> og <summary> kan foldes ud af sig selv, også med tastatur
// (Enter/mellemrum), og skærmlæsere melder selv, om afdelingen er åben eller lukket.
// Vi sender kun id'er ind: selve kilderne ligger i data/references.ts.

type SourceListProps = {
  ids: ReferenceId[];
};

function SourceList({ ids }: SourceListProps) {
  return (
    <details className="sources">
      <summary className="sources__summary">{REFERENCE_TEXTS.toggle}</summary>

      <ul className="sources__list">
        {ids.map((id) => {
          const reference = REFERENCES[id];
          const hasPublication = reference.journal || reference.details;

          return (
            <li key={id} className="sources__item">
              {reference.authors} ({reference.year}) '{reference.title}'.{" "}
              {reference.journal && (
                <span className="sources__journal">{reference.journal}</span>
              )}
              {reference.journal && reference.details && ", "}
              {reference.details}
              {hasPublication && ". "}
              {REFERENCE_TEXTS[reference.linkKind]}{" "}
              <a
                className="sources__link"
                href={reference.url}
                target="_blank"
                rel="noopener noreferrer">
                {reference.url}
                <span className="visually-hidden">
                  {" "}
                  {REFERENCE_TEXTS.newTab}
                </span>
              </a>
              {reference.accessed
                ? ` (${REFERENCE_TEXTS.accessed} ${reference.accessed}).`
                : "."}
              {reference.note && (
                <span className="sources__note">{reference.note}</span>
              )}
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export default SourceList;
