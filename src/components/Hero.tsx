import "./Hero.scss";
import { landingPageContent } from "../data/landingPageContent";

function Hero() {
  const { hero, heroWords } = landingPageContent;

  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">{hero.eyebrow}</p>

        <h1 className="hero__title">
          {hero.titleStart}{" "}
          <span className="hero__highlight">{hero.highlight}</span>{" "}
          {hero.titleEnd}
        </h1>

        <p className="hero__description">{hero.description}</p>
      </div>

      <div className="hero__word-art" aria-hidden="true">
        {heroWords.map((word, index) => (
          <span key={index} className="hero__word">
            {word}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Hero;
