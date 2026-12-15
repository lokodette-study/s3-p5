import {
  ALL_NODES,
  KNOWN_NODES,
  NEW_NODES,
  SCHEMA_LINKS,
} from "../data/schemaNetwork";
import { GERMANE_FOR_FULL_NETWORK } from "../logic/constants";

interface LongTermMemoryProps {
  priorKnowledge: number; // 0-100
  germane: number; // Germane load fra beregningen
}

// Hver prik er enten tændt som "kendt", tændt som "ny" eller slukket
type NodeState = "known" | "new" | "off";

export function LongTermMemory({ priorKnowledge, germane }: LongTermMemoryProps) {
  // Hvor mange kendte prikker er tændt? (forhåndsviden)
  const knownCount = Math.round((priorKnowledge / 100) * KNOWN_NODES.length);

  // Hvor mange nye prikker er vokset frem? (germane load = læring)
  // Math.min sørger for, at vi aldrig går over 100 %
  const learningShare = Math.min(germane / GERMANE_FOR_FULL_NETWORK, 1);
  const newCount = Math.round(learningShare * NEW_NODES.length);

  // Finder ud af, om prik nummer "index" er kendt, ny eller slukket
  function getNodeState(index: number): NodeState {
    const isKnownNode = index < KNOWN_NODES.length;

    if (isKnownNode) {
      return index < knownCount ? "known" : "off";
    }
    const newIndex = index - KNOWN_NODES.length;
    return newIndex < newCount ? "new" : "off";
  }

  // Pilens tykkelse følger læringen: tynd og stiplet, når der ikke læres noget
  const arrowWidth = 1.5 + learningShare * 4;

  // Stierne i "højt græs": jo mere du har gået der, jo tydeligere bliver de.
  // Kendte stier styrkes af forhåndsviden, nye stier af læring (0 = svag, 1 = trådt fast).
  const knownPathStrength = priorKnowledge / 100;
  const newPathStrength = learningShare;

  // Animerede prikker i indkodnings-pilen: jo mere læring, jo hurtigere løber de.
  // Varighed i sekunder for én tur langs pilen (kortere = hurtigere).
  const flowDuration = Math.round((2.8 - learningShare * 1.8) * 10) / 10;
  const ARROW_PATH = "M -36 150 C 10 150, 25 135, 48 135";

  return (
    <figure className="ltm">
      <figcaption className="ltm__title">Langtidshukommelse</figcaption>

      <svg
        className="ltm__svg"
        viewBox="-40 0 280 260"
        role="img"
        aria-label={`Langtidshukommelse: ${knownCount} kendte og ${newCount} nye skema-dele`}>
        {/* Indkodning: pil fra arbejdshukommelsen og ind */}
        <path
          className={`ltm__arrow ${newCount === 0 ? "is-idle" : ""}`}
          d={ARROW_PATH}
          strokeWidth={arrowWidth}
        />
        <path className="ltm__arrow-head" d="M 44 128 L 54 135 L 44 142" />

        {/* Tre prikker, der løber langs pilen. Negativ "begin" starter dem forskudt.
            key skifter med farten, så animationen starter forfra med den nye fart. */}
        {newCount > 0 &&
          [0, 1, 2].map((i) => (
            <circle key={`${flowDuration}-${i}`} className="ltm__flow-dot" r="3.5">
              <animateMotion
                dur={`${flowDuration}s`}
                begin={`-${(i * flowDuration) / 3}s`}
                repeatCount="indefinite"
                path={ARROW_PATH}
              />
            </circle>
          ))}
        <text className="ltm__arrow-label" x="-36" y="172">
          Indkodning
        </text>

        {/* Selve "hukommelsen" */}
        <ellipse className="ltm__area" cx="140" cy="135" rx="90" ry="115" />

        {/* Stregerne først, så prikkerne ligger ovenpå */}
        {SCHEMA_LINKS.map(([from, to]) => {
          const fromState = getNodeState(from);
          const toState = getNodeState(to);
          const isVisible = fromState !== "off" && toState !== "off";
          const isNew = fromState === "new" || toState === "new";

          // Hvor trådt er stien? Slukkede stier er bare græs.
          const strength = !isVisible ? 0 : isNew ? newPathStrength : knownPathStrength;
          const isFaint = isVisible && strength < 0.5; // Svag sti = stiplet

          return (
            <line
              key={`${from}-${to}`}
              className={`ltm__link ${isVisible ? "is-on" : ""} ${isNew ? "is-new" : ""} ${isFaint ? "is-faint" : ""}`}
              // Tykkelse og synlighed vokser med stiens styrke
              style={
                isVisible
                  ? { strokeWidth: 1.5 + strength * 3.5, opacity: 0.45 + strength * 0.55 }
                  : undefined
              }
              x1={ALL_NODES[from].x}
              y1={ALL_NODES[from].y}
              x2={ALL_NODES[to].x}
              y2={ALL_NODES[to].y}
            />
          );
        })}

        {ALL_NODES.map((node, index) => (
          <circle
            key={index}
            className={`ltm__node ltm__node--${getNodeState(index)}`}
            cx={node.x}
            cy={node.y}
            r="7"
          />
        ))}
      </svg>

      <ul className="ltm__legend">
        <li className="ltm__legend-item ltm__legend-item--known">Det du ved i forvejen</li>
        <li className="ltm__legend-item ltm__legend-item--new">Ny læring</li>
      </ul>
      <p className="ltm__note">
        Stierne trædes fastere, jo mere du lærer – som en sti i højt græs.
      </p>
    </figure>
  );
}
