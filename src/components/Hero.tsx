import "./Hero.scss";
import type { CSSProperties } from "react";
import neuralNetwork from "../assets/images/neural-network.webp";
import { landingPageContent } from "../data/landingPageContent";
import { scatterHeroWords } from "../logic/scatterHeroWords";

// Beregnes én gang, når filen indlæses, så ordene ikke flytter sig,
// hver gang Hero tegnes igen.
const scatteredWords = scatterHeroWords(landingPageContent.heroWords);

function Hero() {
  const { eyebrow, titleStart, highlight, titleEnd, description } =
    landingPageContent.hero;

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${neuralNetwork})` }}>
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">{eyebrow}</p>

          <h1 className="hero__title">
            {titleStart} <span className="hero__highlight">{highlight}</span>{" "}
            {titleEnd}
          </h1>

          <p className="hero__description">{description}</p>
        </div>
      </div>

      <div className="hero__word-art" aria-hidden="true">
        {scatteredWords.map((word, index) => (
          <span
            key={`${word.text}-${index}`}
            className={
              word.accent ? "hero__word hero__word--accent" : "hero__word"
            }
            style={
              {
                "--x": `${word.x}%`,
                "--y": `${word.y}%`,
                "--rotate": `${word.rotate}deg`,
                "--size": word.size,
                "--opacity": word.opacity,
              } as CSSProperties
            }>
            {word.text}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Hero;
