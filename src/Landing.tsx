// AI-LOG (15.12.2026): AI (Claude) konverterede filen fra HTML til JSX
// (class -> className, kommentarer, lukkede tags, <pre> med backticks).
// onStart-prop og startknap er indsat af Lotte efter AI'ens forklaring.

import "./landing.scss";

// Landingssiden: konteksten, før man går til simulatoren.
// Kopiér-knapperne virker ikke endnu – de bliver til <CopyButton /> senere.
function Landing({ onStart }: { onStart: () => void }) {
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
              <li>
                <a href="#review">4. Test og review</a>
              </li>
              <li>
                <a href="#dokumenter">5. Dokumentér</a>
              </li>
              <li>
                <a href="#spilleregler">Spilleregler</a>
              </li>
              <li>
                <a href="#tjekliste">Tjekliste</a>
              </li>
            </ul>
          </nav>
        </header>

        <main id="indhold">
          {/* HERO */}
          <section className="hero">
            <h1>
              Hvordan bruger vi AI til at lære smartere som studerende
              frontendudviklere?
            </h1>
            <p className="lead">
              En playbook med konkrete trin, prompts og spilleregler – så AI
              bliver et værktøj i workflowet og ikke en genvej, vi mister
              overblikket i.
            </p>
          </section>
          <button type="button" onClick={onStart}>
            Prøv simulatoren
          </button>
          <section id="problem">
            <h2>AI</h2>
            <p>
              AI kan spare tid i frontendudvikling, men uden en fast
              fremgangsmåde bruger vi det tilfældigt: vi får kode, vi ikke
              forstår, vi bruger tid på at rette AI'ens fejl og kvaliteten
              svinger. For at forstå hvad det gør, skal vi først forstå
              tænkningen og hjerne lidt mere.
            </p>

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
            <p>
              {" "}
              Hvordan kan AI bruges som værktøj til at optimere workflowet i
              frontendudvikling – uden at gå på kompromis med kvalitet og
              forståelse?{" "}
            </p>
          </section>

          {/* FASE 1 */}
          <section id="planlaeg" className="fase">
            <h2>
              <span className="nr">1</span> Planlæg
            </h2>
            <p>
              Brug AI til at få struktur på opgaven, før du skriver en eneste
              linje kode.
            </p>

            <div className="cols">
              <div>
                <h3>Brug AI til</h3>
                <ul>
                  <li>at dele en opgave op i mindre trin</li>
                  <li>at brainstorme komponenter og sidestruktur</li>
                  <li>at finde edge cases, du ikke har tænkt på</li>
                </ul>
              </div>
              <div>
                <h3>Pas på</h3>
                <ul>
                  <li>at planen passer til jeres faktiske krav</li>
                  <li>at du selv beslutter, hvad der er vigtigst</li>
                </ul>
              </div>
            </div>

            <h3>Eksempel på prompt</h3>
            <div className="prompt">
              <pre>{`Jeg skal lave en landingpage med hero, tre features og en kontaktformular.
  Del opgaven op i konkrete trin, jeg kan arbejde igennem i rækkefølge.
  Foreslå HTML-struktur (semantiske tags) – men skriv ikke CSS endnu.`}</pre>
              <button className="copy-btn" type="button">
                Kopiér
              </button>
            </div>
          </section>

          {/* FASE 2 */}
          <section id="design" className="fase">
            <h2>
              <span className="nr">2</span> Fra design til kode
            </h2>
            <p>
              Brug AI som sparringspartner, når et design skal oversættes til
              HTML og CSS.
            </p>

            <div className="cols">
              <div>
                <h3>Brug AI til</h3>
                <ul>
                  <li>at foreslå layout med grid eller flexbox</li>
                  <li>at lave et første udkast til komponenter</li>
                  <li>at omsætte farver og typografi til CSS-variabler</li>
                </ul>
              </div>
              <div>
                <h3>Pas på</h3>
                <ul>
                  <li>generisk design, der ligner alt andet</li>
                  <li>tilgængelighed: kontrast, fokus, alt-tekster</li>
                </ul>
              </div>
            </div>

            <h3>Eksempel på prompt</h3>
            <div className="prompt">
              <pre>{`Her er mit design som beskrivelse: [indsæt]. Lav HTML og CSS med
  mobile-first, CSS-variabler til farver og semantiske tags.
  Forklar kort, hvorfor du valgte grid eller flexbox de forskellige steder.`}</pre>
              <button className="copy-btn" type="button">
                Kopiér
              </button>
            </div>
          </section>

          {/* FASE 3 */}
          <section id="kode" className="fase">
            <h2>
              <span className="nr">3</span> Skriv kode
            </h2>
            <p>
              Her sparer AI mest tid på gentagelser – men det er også her, du
              nemmest mister forståelsen.
            </p>

            <div className="cols">
              <div>
                <h3>Brug AI til</h3>
                <ul>
                  <li>boilerplate og gentaget kode</li>
                  <li>at forklare fejlbeskeder i konsollen</li>
                  <li>at foreslå alternative løsninger</li>
                </ul>
              </div>
              <div>
                <h3>Pas på</h3>
                <ul>
                  <li>at indsætte kode, du ikke kan forklare</li>
                  <li>forældede eller opfundne metoder og biblioteker</li>
                </ul>
              </div>
            </div>

            <h3>Eksempel på prompt</h3>
            <div className="prompt">
              <pre>{`Jeg får denne fejl: [indsæt fejl]. Her er min kode: [indsæt kode].
  Forklar årsagen i enkle ord, og vis den mindste ændring, der løser det.`}</pre>
              <button className="copy-btn" type="button">
                Kopiér
              </button>
            </div>
          </section>

          {/* FASE 4 */}
          <section id="review" className="fase">
            <h2>
              <span className="nr">4</span> Test og review
            </h2>
            <p>Lad AI være et ekstra par øjne – ikke den, der godkender.</p>

            <div className="cols">
              <div>
                <h3>Brug AI til</h3>
                <ul>
                  <li>at gennemgå koden for fejl og dårlige vaner</li>
                  <li>at foreslå tests</li>
                  <li>at tjekke tilgængelighed og responsivitet</li>
                </ul>
              </div>
              <div>
                <h3>Pas på</h3>
                <ul>
                  <li>at AI siger "ser godt ud" til kode med fejl</li>
                  <li>at du stadig tester i browseren selv</li>
                </ul>
              </div>
            </div>

            <h3>Eksempel på prompt</h3>
            <div className="prompt">
              <pre>{`Lav et code review af dette uddrag: [indsæt kode].
  Fokusér på tilgængelighed, læsbarhed og responsivitet.
  Giv max 5 forslag, sorteret efter vigtighed.`}</pre>
              <button className="copy-btn" type="button">
                Kopiér
              </button>
            </div>
          </section>

          {/* FASE 5 */}
          <section id="dokumenter" className="fase">
            <h2>
              <span className="nr">5</span> Dokumentér
            </h2>
            <p>
              Dokumentation bliver ofte glemt. Her kan AI gøre det nemt at komme
              i mål.
            </p>

            <div className="cols">
              <div>
                <h3>Brug AI til</h3>
                <ul>
                  <li>kommentarer og README-filer</li>
                  <li>commit-beskeder</li>
                  <li>at opsummere, hvad du har lavet og lært</li>
                </ul>
              </div>
              <div>
                <h3>Pas på</h3>
                <ul>
                  <li>at dokumentationen stemmer med koden</li>
                  <li>at du skriver i din egen stemme</li>
                </ul>
              </div>
            </div>

            <h3>Eksempel på prompt</h3>
            <div className="prompt">
              <pre>{`Skriv en kort README til dette projekt: [indsæt beskrivelse].
  Medtag: formål, sådan kommer man i gang, mappestruktur.
  Hold det under 200 ord.`}</pre>
              <button className="copy-btn" type="button">
                Kopiér
              </button>
            </div>
          </section>

          {/* SPILLEREGLER */}
          <section id="spilleregler">
            <h2>Spilleregler</h2>
            <ol className="rules">
              <li>
                <strong>Forstå, før du bruger.</strong> Kan du ikke forklare
                koden, må den ikke ind i projektet.
              </li>
              <li>
                <strong>Tjek altid output.</strong> Test i browseren og læs
                dokumentationen, når noget er nyt.
              </li>
              <li>
                <strong>Del ikke følsomme data.</strong> Ingen nøgler,
                adgangskoder eller personoplysninger i prompts.
              </li>
              <li>
                <strong>Vær præcis.</strong> Gode prompts har kontekst, mål og
                begrænsninger.
              </li>
              <li>
                <strong>Vær åben om brugen.</strong> Noter, hvad du har brugt AI
                til.
              </li>
            </ol>
          </section>

          {/* TJEKLISTE */}
          <section id="tjekliste">
            <h2>Tjekliste før du afleverer</h2>
            <ul className="checklist">
              <li>
                <label>
                  <input type="checkbox" /> Jeg kan forklare al kode i projektet
                </label>
              </li>
              <li>
                <label>
                  <input type="checkbox" /> Jeg har testet på mobil og desktop
                </label>
              </li>
              <li>
                <label>
                  <input type="checkbox" /> Jeg har tjekket tilgængelighed
                  (kontrast, tastatur, alt-tekster)
                </label>
              </li>
              <li>
                <label>
                  <input type="checkbox" /> Ingen følsomme data er delt med AI
                </label>
              </li>
              <li>
                <label>
                  <input type="checkbox" /> Jeg har noteret, hvor AI er brugt
                </label>
              </li>
            </ul>
          </section>

          <footer>
            <p>Kilder: [tilføj dine egne kilder her]</p>
          </footer>
        </main>
      </div>
    </>
  );
}

export default Landing;
