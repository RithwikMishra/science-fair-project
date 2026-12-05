import "./App.css";

/* ============================================================
   EDIT ONLY THIS BLOCK. Everything you see on the website
   comes from the text below. Keep the quote marks and commas.
   ============================================================ */
const PROJECT = {
  title: "Your Project Title Goes Here",
  tagline: "One sentence that explains what you investigated.",
  name: "Rithwik Mishra & Krish Sridhar",
  category: "Physics",
  fair: "Science Fair 2026",

  question: "What is the question you set out to answer?",
  hypothesis:
    "If I change ___, then ___ will happen, because ___.",

  background: [
    "Write a short paragraph that explains the science behind your project.",
    "Add a second paragraph if you need one, or delete this line.",
  ],

  variables: [
    { label: "Independent", value: "What you changed" },
    { label: "Dependent", value: "What you measured" },
    { label: "Controlled", value: "What you kept the same" },
  ],

  materials: ["Item one", "Item two", "Item three", "Item four"],

  procedure: [
    "Describe the first step.",
    "Describe the second step.",
    "Describe the third step.",
    "Describe the fourth step.",
  ],

  results: {
    caption: "Average result for each group",
    unit: "cm",
    data: [
      { label: "Group A", value: 12 },
      { label: "Group B", value: 18 },
      { label: "Group C", value: 25 },
      { label: "Group D", value: 9 },
    ],
    summary: "Describe what the numbers show in one or two sentences.",
  },

  conclusion: [
    "Was your hypothesis supported? Explain why.",
    "What would you test next time?",
  ],

  references: ["Source one (author, title, year)", "Source two"],

  acknowledgements: "Thank the people who helped you.",

  /* Photos are optional. Put image files in the "public/photos" folder,
     then list them like this (delete the // marks to turn them on):
     { src: "/photos/setup.jpg", caption: "My experiment setup" }, */
  photos: [
    // { src: "/photos/setup.jpg", caption: "My experiment setup" },
  ],
};
/* ============================================================ */

const NAV = [
  ["question", "Question"],
  ["background", "Background"],
  ["method", "Method"],
  ["results", "Results"],
  ["conclusion", "Conclusion"],
];

function Eyebrow({ num, children }) {
  return (
    <p className="eyebrow">
      <span>{num}</span>
      {children}
    </p>
  );
}

function BarChart({ data, unit }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const top = Math.max(...data.map((d) => d.value));
  return (
    <div className="chart" role="img" aria-label="Bar chart of results">
      {data.map((d) => (
        <div className="bar-row" key={d.label}>
          <span className="bar-label">{d.label}</span>
          <div className="bar-track">
            <div
              className={`bar ${d.value === top ? "bar-top" : ""}`}
              style={{ width: `${(d.value / max) * 100}%` }}
            />
          </div>
          <span className="bar-value">
            {d.value} {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const P = PROJECT;
  const values = P.results.data.map((d) => d.value);
  const high = P.results.data.reduce((a, b) => (b.value > a.value ? b : a));
  const low = P.results.data.reduce((a, b) => (b.value < a.value ? b : a));
  const avg = (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
  const u = P.results.unit;
  const concNum = P.photos.length > 0 ? "06" : "05";

  return (
    <>
      <header className="top">
        <a href="#top" className="top-brand">
          <span className="logo-mark" />
          {P.fair}
        </a>
        <nav className="top-nav" aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <a className="top-cta" href="#results">
          View Results
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="tag">{P.category}</p>
              <h1>{P.title}</h1>
              <p className="hero-tag">{P.tagline}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#results">
                  View Results
                </a>
                <a className="btn btn-ghost" href="#method">
                  Read the Method
                </a>
              </div>
            </div>

            <aside className="glance" aria-label="Project at a glance">
              <p className="glance-title">Project at a glance</p>
              <dl>
                <div>
                  <dt>Researcher</dt>
                  <dd>{P.name}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{P.category}</dd>
                </div>
                <div>
                  <dt>Event</dt>
                  <dd>{P.fair}</dd>
                </div>
                <div>
                  <dt>Variable tested</dt>
                  <dd>{P.variables[0].value}</dd>
                </div>
                <div>
                  <dt>Measured</dt>
                  <dd>{P.variables[1].value}</dd>
                </div>
              </dl>
            </aside>
          </div>

          <div className="wrap stats">
            <div className="stat">
              <span className="stat-num">{P.results.data.length}</span>
              <span className="stat-cap">Groups tested</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                {high.value}
                <small>{u}</small>
              </span>
              <span className="stat-cap">Highest · {high.label}</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                {low.value}
                <small>{u}</small>
              </span>
              <span className="stat-cap">Lowest · {low.label}</span>
            </div>
            <div className="stat">
              <span className="stat-num">
                {avg}
                <small>{u}</small>
              </span>
              <span className="stat-cap">Average</span>
            </div>
          </div>
        </section>

        <section className="sec" id="question">
          <div className="wrap">
            <Eyebrow num="01">Research Question</Eyebrow>
            <div className="cards-2">
              <article className="panel">
                <h3>The Question</h3>
                <p className="lead">{P.question}</p>
              </article>
              <article className="panel panel-accent">
                <h3>Hypothesis</h3>
                <p className="lead">{P.hypothesis}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="sec sec-gray" id="background">
          <div className="wrap split">
            <div>
              <Eyebrow num="02">Background</Eyebrow>
              <h2>The science behind the project</h2>
            </div>
            <div className="prose">
              {P.background.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="method">
          <div className="wrap">
            <Eyebrow num="03">Method</Eyebrow>
            <h2>Variables</h2>
            <div className="cards-3">
              {P.variables.map((v) => (
                <article className="vcard" key={v.label}>
                  <span className="vcard-label">{v.label}</span>
                  <span className="vcard-value">{v.value}</span>
                </article>
              ))}
            </div>

            <div className="split method">
              <div>
                <h3 className="sub">Materials</h3>
                <ul className="mats">
                  {P.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="sub">Procedure</h3>
                <ol className="timeline">
                  {P.procedure.map((s, i) => (
                    <li key={i}>
                      <span className="dot">{String(i + 1).padStart(2, "0")}</span>
                      <p>{s}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="sec sec-dark" id="results">
          <div className="wrap">
            <Eyebrow num="04">Results</Eyebrow>
            <h2>{P.results.caption}</h2>
            <div className="results">
              <div className="dark-card">
                <BarChart data={P.results.data} unit={u} />
              </div>
              <div className="dark-card">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Group</th>
                      <th>Result ({u})</th>
                    </tr>
                  </thead>
                  <tbody>
                    {P.results.data.map((d) => (
                      <tr key={d.label}>
                        <td>{d.label}</td>
                        <td>{d.value}</td>
                      </tr>
                    ))}
                    <tr className="avg">
                      <td>Average</td>
                      <td>{avg}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="finding">
              <span>Key finding</span>
              {P.results.summary}
            </p>
          </div>
        </section>

        {P.photos.length > 0 && (
          <section className="sec">
            <div className="wrap">
              <Eyebrow num="05">Photos</Eyebrow>
              <h2>Experiment gallery</h2>
              <div className="photos">
                {P.photos.map((p) => (
                  <figure key={p.src}>
                    <img src={p.src} alt={p.caption} />
                    <figcaption>{p.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="sec sec-gray" id="conclusion">
          <div className="wrap split">
            <div>
              <Eyebrow num={concNum}>Conclusion</Eyebrow>
              <h2>What we learned</h2>
            </div>
            <div className="prose">
              {P.conclusion.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap split">
            <div>
              <Eyebrow num="+">References</Eyebrow>
              <ol className="refs">
                {P.references.map((r, i) => (
                  <li key={r}>
                    <span>[{i + 1}]</span>
                    {r}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <Eyebrow num="+">Acknowledgements</Eyebrow>
              <p className="prose-p">{P.acknowledgements}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>{P.title}</span>
          <span>
            {P.name} · {P.fair}
          </span>
        </div>
      </footer>
    </>
  );
}