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

function Heading({ num, children }) {
  return (
    <div className="heading">
      <span className="heading-num">{num}</span>
      <h2>{children}</h2>
    </div>
  );
}

function BarChart({ data, unit }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="chart" role="img" aria-label="Bar chart of results">
      {data.map((d, i) => (
        <div className="bar-row" key={d.label}>
          <span className="bar-label">{d.label}</span>
          <div className="bar-track">
            <div
              className={`bar bar-${i % 4}`}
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
  const best = P.results.data.reduce((a, b) => (b.value > a.value ? b : a));

  return (
    <>
      <header className="top">
        <a href="#top" className="top-brand">
          {P.fair}
        </a>
        <nav className="top-nav" aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <p className="chip">{P.category}</p>
            <h1>{P.title}</h1>
            <p className="hero-tag">{P.tagline}</p>
            <p className="hero-by">
              By <strong>{P.name}</strong>
            </p>
            <a className="btn" href="#question">
              See the Project
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="shape sq" />
            <span className="shape ci" />
            <span className="shape tr" />
            <span className="shape ring" />
          </div>
        </section>

        <section className="band" id="question">
          <div className="wrap two">
            <div className="card card-yellow">
              <Heading num="01">The Question</Heading>
              <p className="big">{P.question}</p>
            </div>
            <div className="card card-teal">
              <Heading num="02">Hypothesis</Heading>
              <p className="big">{P.hypothesis}</p>
            </div>
          </div>
        </section>

        <section className="band band-ink" id="background">
          <div className="wrap">
            <Heading num="03">Background</Heading>
            <div className="prose">
              {P.background.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="method">
          <div className="wrap">
            <Heading num="04">Variables</Heading>
            <div className="vars">
              {P.variables.map((v) => (
                <div className="var" key={v.label}>
                  <span className="var-label">{v.label}</span>
                  <span className="var-value">{v.value}</span>
                </div>
              ))}
            </div>

            <div className="two method">
              <div>
                <Heading num="05">Materials</Heading>
                <ul className="checks">
                  {P.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div>
                <Heading num="06">Procedure</Heading>
                <ol className="steps">
                  {P.procedure.map((s, i) => (
                    <li key={i}>
                      <span className="step-n">{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="band band-yellow" id="results">
          <div className="wrap">
            <Heading num="07">Results</Heading>
            <div className="results">
              <div className="card card-white">
                <p className="chart-title">{P.results.caption}</p>
                <BarChart data={P.results.data} unit={P.results.unit} />
              </div>
              <div className="stat">
                <span className="stat-label">Highest result</span>
                <span className="stat-value">
                  {best.value} {P.results.unit}
                </span>
                <span className="stat-name">{best.label}</span>
              </div>
            </div>
            <p className="summary">{P.results.summary}</p>
          </div>
        </section>

        {P.photos.length > 0 && (
          <section className="band">
            <div className="wrap">
              <Heading num="08">Photos</Heading>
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

        <section className="band band-teal" id="conclusion">
          <div className="wrap">
            <Heading num={P.photos.length > 0 ? "09" : "08"}>Conclusion</Heading>
            <div className="prose">
              {P.conclusion.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap two">
            <div>
              <Heading num="+">References</Heading>
              <ul className="refs">
                {P.references.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <div>
              <Heading num="+">Thank You</Heading>
              <p>{P.acknowledgements}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <span>{P.title}</span>
        <span>
          {P.name} · {P.fair}
        </span>
      </footer>
    </>
  );
}