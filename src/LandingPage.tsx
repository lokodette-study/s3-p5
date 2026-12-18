import "./LandingPage.scss";
import { landingPageContent } from "./data/landingPageContent";
import Hero from "./components/Hero";
import SourceList from "./components/SourceList";

function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <>
      <div className="layout">
        <main id="indhold">
          <Hero />
          <div className="container landing">
            <section id="problem" className="problem">
              <p className="eyebrow">{landingPageContent.problem.eyebrow}</p>
              <h2>{landingPageContent.problem.subtitle}</h2>
              <p className="lead">{landingPageContent.problem.description}</p>
            </section>

            <section id="cognitive-load">
              <p className="eyebrow">
                {landingPageContent.cognitiveLoad.eyebrow}
              </p>
              <h2 className="cognitiveload">
                {landingPageContent.cognitiveLoad.title}
              </h2>

              <p className="contenttext">
                {landingPageContent.cognitiveLoad.introduction}
              </p>

              <div className="load-cards">
                {landingPageContent.cognitiveLoad.types.map((type, index) => (
                  <article
                    key={type.title}
                    className={`load-card load-card--${["intrinsic", "extraneous", "germane"][index]}`}>
                    <h3>{type.title.split(" (")[0]}</h3>

                    <p className="load-card__subtitle">
                      ({type.title.split(" (")[1]}
                    </p>

                    <p className="load-card__description">{type.description}</p>
                  </article>
                ))}
              </div>
              <p>
                <em>{landingPageContent.cognitiveLoad.source}</em>
              </p>
            </section>

            <section id="aiLearning" className="ai-learning">
              <div className="ai-learning__intro">
                <p className="eyebrow">{landingPageContent.aiLearning.title}</p>
                <h2>{landingPageContent.aiLearning.subtitle}</h2>
                <p className="lead">
                  {landingPageContent.aiLearning.description}
                </p>
              </div>

              <div className="ai-learning__sections">
                {landingPageContent.aiLearning.sections.map((section) => (
                  <article className="ai-learning__section" key={section.title}>
                    <h3>{section.title}</h3>
                    <div className="ai-learning__text">
                      {section.text.split("\n\n").map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    <SourceList ids={section.sources} />
                  </article>
                ))}
              </div>

              <p className="ai-learning__transition">
                {landingPageContent.aiLearning.transition}
              </p>
            </section>

            <section className="simulator-teaser">
              <h2 className="simulator-teaser__title">
                {landingPageContent.simulatorTeaser.title}
              </h2>
              <p className="simulator-teaser__text">
                {landingPageContent.simulatorTeaser.text}
              </p>

              <button className="SimButton" type="button" onClick={onStart}>
                {landingPageContent.simulatorButton}
              </button>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

export default LandingPage;
