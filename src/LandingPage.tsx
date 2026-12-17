// AI-LOG (15.12.2026): AI (Claude) konverterede filen fra HTML til JSX
// (class -> className, kommentarer, lukkede tags, <pre> med backticks).
// onStart-prop og startknap er indsat af Lotte efter AI'ens forklaring.

import "./LandingPage.scss";

// Landingssiden: konteksten, før man går til simulatoren.
// Kopiér-knapperne virker ikke endnu – de bliver til <CopyButton /> senere.
function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <>
      <a className="skip-link" href="#indhold">
        Spring til indhold
      </a>
      <div className="layout">
        {/* SIDEMENU: på mobil ligger den øverst */}
        <header className="sidebar">
          <p className="site-title">AI-playbook</p>
          <nav aria-label="Playbookens afsnit">
            <ul>
              <li>
                <a href="#problem">Problemet</a>
              </li>
              <li>
                <a href="#planlaeg">1. Planlæg</a>
              </li>
              <li>
                <a href="#design">2. Fra design til kode</a>
              </li>
              <li>
                <a href="#kode">3. Skriv kode</a>
              </li>
            </ul>
          </nav>
        </header>

        <main id="indhold">
          {/* HERO */}
          <section className="hero">
            <h1>Lær smartere med AI</h1>
            <h2>AI ændrer måden, vi programmerer på. Men hvad betyder det for din læring som studerende?</h2>
            <p className="lead">
              En playbook med konkrete trin, prompts og spilleregler – så AI
              bliver et værktøj i workflowet og ikke en genvej, vi mister
              overblikket i.
            </p>
          </section>

          <section className="problem">
            <h2>Hvorfor skal vi stadig lære at programmere, når AI kan gøre det for os, og hvad risikerer vi at miste, hvis vi lader AI overtage?</h2>
            <h2>AI ændrer måden, vi programmerer på. Men hvad betyder det for din læring som studerende?</h2>
            <p className="lead">
              En playbook med konkrete trin, prompts og spilleregler – så AI
              bliver et værktøj i workflowet og ikke en genvej, vi mister
              overblikket i.
            </p>
            </section>
  
          <section id="problem">
            <h2>AI</h2>
            <p>
              AI kan spare tid i frontendudvikling, men uden en fast
              fremgangsmåde bruger vi det tilfældigt: vi får kode, vi ikke
              forstår, vi bruger tid på at rette AI'ens fejl og kvaliteten
              svinger. For at forstå hvad det gør, skal vi først forstå
              tænkningen og hjerne lidt mere.
            </p>
                  </section>
          <section>
            <h2 className="cognitiveload">
              De 3 typer belastning i hjernen (Cognitive Load)
            </h2>
            <p className="contenttext">
              Inden for læringsteori deler man belastningen op i tre dele:
            </p>
            <ol>
              <li>
                <h3>Intrinsic Load (Selv stoffets sværhedsgrad):</h3> Det, der
                naturligt er svært ved opgaven. Eksempel: At forstå logikken i
                et `if/else`-statement eller et `for`-loop.
              </li>
              <li>
                <h3>Extraneous Load (Unødig støj):</h3> Det, der forstyrrer og
                tager plads uden at hjælpe din læring. Eksempel: En uoverskuelig
                fejlmeddelelse, manglende semikolon, en dårlig PP-præsentation
                eller at kopiere 50 linjer AI-kode, du ikke forstår.
              </li>
              <li>
                <h3>Germane Load (Den gode læringsbelastning):</h3> Den mentale
                energi, du bruger på at koble ny viden sammen med noget, du
                allerede ved, så det lagres i langtidshukommelsen.
              </li>
            </ol>
            <p>
              <em>
                Kilde: Sweller, J. (1988) 'Cognitive Load During Problem
                Solving: Effects on Learning'. Cognitive Science, 12(2), pp.
                257-285. DOI: https://doi.org/10.1207/s15516709cog1202_4.
              </em>
            </p>
            <button className="SimButton" type="button" onClick={onStart}>
            Prøv simulatoren
          </button>
            </section>
            </main>
          </div>
          </>
     );
  
}

export default LandingPage;
