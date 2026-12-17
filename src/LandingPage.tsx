import "./LandingPage.scss";
import { landingPageContent } from "./data/landingPageContent";
import Hero from "./components/Hero";

function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <>
      <a className="skip-link" href="#indhold">
        {landingPageContent.skipLink}
      </a>

      <div className="layout">
        <header className="header">
          <p className="site-title">{landingPageContent.siteTitle}</p>
          <nav aria-label={landingPageContent.navigationLabel}>
            <ul>
              {landingPageContent.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="indhold">
          <Hero />

          <section id="problem" className="problem">
            <p className="eyebrow">{landingPageContent.aiLearning.title}</p>
            <h2>{landingPageContent.problem.subtitle}</h2>
            <p className="lead">{landingPageContent.problem.description}</p>
          </section>

          <section id="cognitive-load">
            <h2 className="cognitiveload">
              {landingPageContent.cognitiveLoad.title}
            </h2>

            <p className="contenttext">
              {landingPageContent.cognitiveLoad.introduction}
            </p>

            <ol>
              {landingPageContent.cognitiveLoad.types.map((type) => (
                <li key={type.title}>
                  <h3>{type.title}</h3>
                  {type.description}
                </li>
              ))}
            </ol>

            <p>
              <em>{landingPageContent.cognitiveLoad.source}</em>
            </p>
          </section>

          <section id="aiLearning" className="columns">
            <p className="eyebrow">{landingPageContent.aiLearning.title}</p>

            <h2>{landingPageContent.aiLearning.subtitle}</h2>
            <p className="lead">{landingPageContent.aiLearning.description}</p>
          </section>

          <button className="SimButton" type="button" onClick={onStart}>
            {landingPageContent.simulatorButton}
          </button>
        </main>
      </div>
    </>
  );
}

export default LandingPage;
