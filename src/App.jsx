import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

/* ============================================================
   EDIT ONLY THIS BLOCK. Everything you see on the website
   comes from the text below. Keep the quote marks and commas.
   ============================================================ */
const PROJECT = {
  event: "Science Fair 2027",
  category: "Category (e.g. Engineering Mechanics)",
  title: "Your Project Title Goes Here",
  tagline: "One sentence that explains what you built or discovered.",
  school: "Your School",
  mentor: "Mentor or advisor name",

  /* The two researchers */
  team: [
    {
      name: "First Researcher",
      role: "Lead on design and build",
      bio: "One or two sentences about this person and what they did on the project.",
    },
    {
      name: "Second Researcher",
      role: "Lead on testing and analysis",
      bio: "One or two sentences about this person and what they did on the project.",
    },
  ],

  /* Big numbers on the first screen. Use 3 or 4. Numbers count up. */
  headline: [
    { value: "94", unit: "%", label: "Accuracy achieved" },
    { value: "3.2", unit: "x", label: "Faster than baseline" },
    { value: "120", unit: "", label: "Trials completed" },
    { value: "18", unit: "mo", label: "Months of research" },
  ],

  /* Key terms: visitors click a term to read its definition */
  glossary: [
    { term: "Key term one", def: "A plain-language definition a visitor can understand." },
    { term: "Key term two", def: "Another short definition." },
    { term: "Key term three", def: "Another short definition." },
  ],

  abstract: [
    "Write the abstract here: the problem, what you did, what you found, and why it matters. Aim for 100 to 160 words so it fits on one screen.",
  ],

  problem: "Describe the real-world problem in two or three sentences.",
  goal: "State your engineering goal or research objective in one clear sentence.",
  why: "Explain who is affected and why solving this matters.",

  /* Visitors click each idea to compare the usual approach with yours */
  innovations: [
    {
      title: "Novel idea one",
      existing: "How this problem is usually handled today.",
      ours: "What you did differently, and why it works better.",
    },
    {
      title: "Novel idea two",
      existing: "The usual approach for this part.",
      ours: "Your approach for this part.",
    },
    {
      title: "Novel idea three",
      existing: "The usual approach for this part.",
      ours: "Your approach for this part.",
    },
  ],

  variables: [
    { label: "Independent", value: "What you changed" },
    { label: "Dependent", value: "What you measured" },
    { label: "Controlled", value: "What you kept the same" },
  ],

  method: [
    { title: "Design", text: "Describe how you planned the experiment or system." },
    { title: "Build", text: "Describe how you built or set it up." },
    { title: "Test", text: "Describe how you ran the trials and collected data." },
    { title: "Analyze", text: "Describe how you processed and checked the results." },
  ],

  tools: ["Tool or material one", "Tool or material two", "Software or equipment three"],

  results: {
    caption: "Average result for each group",
    unit: "cm",
    data: [
      { label: "Group A", value: 12 },
      { label: "Group B", value: 18 },
      { label: "Group C", value: 25 },
      { label: "Group D", value: 9 },
    ],
    findings: [
      "First key finding, stated in one sentence.",
      "Second key finding, stated in one sentence.",
      "Third key finding, stated in one sentence.",
    ],
  },

  analysis: [
    "Was your hypothesis supported? Explain what the data show and note any statistical tests or error analysis.",
  ],

  impact: ["Describe how this work could be applied in the real world."],
  future: ["Describe what you would test or build next.", "List limits you want to improve."],

  /* Optional: delete the // marks to show awards on the Impact screen. */
  awards: [
    // { title: "1st Place, Category", org: "Regional Science Fair" },
  ],

  acknowledgements: "Thank the mentors, teachers and family who helped you.",
  references: ["Source one (author, title, year)", "Source two"],

  /* Optional photos: put files in "public/photos", then list them here.
     A Gallery screen appears automatically. */
  photos: [
    // { src: "/photos/setup.jpg", caption: "My experiment setup" },
  ],
};
/* ============================================================ */

const ALL_TABS = [
  ["overview", "Overview"],
  ["problem", "Problem"],
  ["innovation", "Innovation"],
  ["method", "Method"],
  ["results", "Results"],
  ["impact", "Impact"],
  ["gallery", "Gallery"],
  ["team", "Team"],
];

const pad = (n) => String(n).padStart(2, "0");
const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- small helpers ---------- */

function CountUp({ value }) {
  const text = String(value);
  const animate = /^\d+(\.\d+)?$/.test(text);
  const target = parseFloat(text);
  const decimals = (text.split(".")[1] || "").length;
  const [n, setN] = useState(animate && !reduced() ? 0 : target);

  useEffect(() => {
    if (!animate || reduced()) return;
    let raf;
    let t0;
    const step = (t) => {
      if (t0 === undefined) t0 = t;
      const k = Math.min((t - t0) / 1000, 1);
      setN(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [animate, target]);

  return <>{animate ? n.toFixed(decimals) : text}</>;
}

/* Drifting network of dots that reacts to the pointer */
function NetworkCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const host = c.parentElement;
    const ctx = c.getContext("2d");
    const still = reduced();
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let nodes = [];
    let raf = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of nodes) {
        if (!still) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(110,130,175,${0.32 * (1 - d / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 170) {
          ctx.strokeStyle = `rgba(242,106,27,${0.85 * (1 - dm / 170)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.fillStyle = dm < 170 ? "#f26a1b" : "#7d90b8";
        ctx.beginPath();
        ctx.arc(a.x, a.y, dm < 170 ? 2.6 : 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(95, (w * h) / 13000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }));
      draw();
    };

    const move = (e) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const leave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    if (!still) raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas className="net" ref={ref} aria-hidden="true" />;
}

function Eyebrow({ num, children }) {
  return (
    <p className="eyebrow">
      <span>{num}</span>
      {children}
    </p>
  );
}

/* ---------- screens ---------- */

function Overview({ P, go, names }) {
  return (
    <section className="view v-hero">
      <NetworkCanvas />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="tag">
            {P.event} · {P.category}
          </p>
          <h1>{P.title}</h1>
          <p className="hero-tag">{P.tagline}</p>
          <p className="hero-by">
            By <strong>{names}</strong>
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => go("problem")}>
              Explore the Project
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => go("results")}>
              Jump to Results
            </button>
          </div>
        </div>

        <aside className="glance" aria-label="Project at a glance">
          <p className="glance-title">Project at a glance</p>
          <dl>
            <div>
              <dt>Researchers</dt>
              <dd>{names}</dd>
            </div>
            <div>
              <dt>School</dt>
              <dd>{P.school}</dd>
            </div>
            <div>
              <dt>Mentor</dt>
              <dd>{P.mentor}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{P.category}</dd>
            </div>
            <div>
              <dt>Event</dt>
              <dd>{P.event}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="wrap stats">
        {P.headline.map((h) => (
          <div className="stat" key={h.label}>
            <span className="stat-num">
              <CountUp value={h.value} />
              {h.unit && <small>{h.unit}</small>}
            </span>
            <span className="stat-cap">{h.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Problem({ P }) {
  const [t, setT] = useState(0);
  return (
    <section className="view v-gray">
      <div className="wrap two-col">
        <div>
          <Eyebrow num="01">Abstract</Eyebrow>
          <h2>The project in brief</h2>
          <div className="prose">
            {P.abstract.map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </div>

          <p className="mini-label">Key terms · click to read</p>
          <div className="chips">
            {P.glossary.map((g, i) => (
              <button
                type="button"
                key={g.term}
                className={i === t ? "on" : ""}
                onClick={() => setT(i)}
              >
                {g.term}
              </button>
            ))}
          </div>
          <div className="define" key={t}>
            <strong>{P.glossary[t].term}</strong>
            <span>{P.glossary[t].def}</span>
          </div>
        </div>

        <div>
          <Eyebrow num="02">Problem and Goal</Eyebrow>
          <h2>What we set out to solve</h2>
          <article className="panel">
            <h3>The Problem</h3>
            <p className="lead">{P.problem}</p>
          </article>
          <article className="panel panel-accent">
            <h3>Engineering Goal</h3>
            <p className="lead">{P.goal}</p>
          </article>
          <p className="why">
            <span>Why it matters</span>
            {P.why}
          </p>
        </div>
      </div>
    </section>
  );
}

function Innovation({ P }) {
  const [i, setI] = useState(0);
  const it = P.innovations[i];
  return (
    <section className="view v-white">
      <div className="wrap">
        <Eyebrow num="03">Innovation</Eyebrow>
        <h2>What is new · click an idea to compare</h2>
        <div className="md">
          <div className="md-list" role="tablist">
            {P.innovations.map((x, k) => (
              <button
                type="button"
                role="tab"
                aria-selected={k === i}
                key={x.title}
                className={k === i ? "on" : ""}
                onClick={() => setI(k)}
              >
                <span className="md-n">{pad(k + 1)}</span>
                <span>{x.title}</span>
              </button>
            ))}
          </div>
          <div className="md-detail" key={i}>
            <div className="vs">
              <article className="vs-card vs-old">
                <span className="vs-tag">Typical approach</span>
                <p>{it.existing}</p>
              </article>
              <span className="vs-arrow" aria-hidden="true">
                →
              </span>
              <article className="vs-card vs-new">
                <span className="vs-tag">Our approach</span>
                <p>{it.ours}</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Method({ P }) {
  const [s, setS] = useState(0);
  const last = P.method.length - 1;
  return (
    <section className="view v-gray">
      <div className="wrap">
        <Eyebrow num="04">Methodology</Eyebrow>
        <h2>How the work was done</h2>
        <div className="method-grid">
          <div>
            <ol className="stepper" style={{ "--n": P.method.length }}>
              {P.method.map((m, k) => (
                <li key={m.title} className={k < s ? "done" : k === s ? "now" : ""}>
                  <button type="button" onClick={() => setS(k)} aria-label={`Step ${k + 1}: ${m.title}`}>
                    <span className="st-dot">{pad(k + 1)}</span>
                    <span className="st-name">{m.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            <article className="step-detail" key={s}>
              <span className="step-count">
                Step {s + 1} of {P.method.length}
              </span>
              <h3>{P.method[s].title}</h3>
              <p>{P.method[s].text}</p>
              <div className="step-nav">
                <button type="button" className="mini" disabled={s === 0} onClick={() => setS(s - 1)}>
                  ← Back
                </button>
                <button type="button" className="mini mini-fill" disabled={s === last} onClick={() => setS(s + 1)}>
                  Next step →
                </button>
              </div>
            </article>
          </div>

          <div className="side-stack">
            <div>
              <h3 className="sub">Variables</h3>
              <div className="vlist">
                {P.variables.map((v) => (
                  <div className="vrow" key={v.label}>
                    <span>{v.label}</span>
                    <strong>{v.value}</strong>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="sub">Tools and materials</h3>
              <ul className="mats">
                {P.tools.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Results({ P }) {
  const R = P.results;
  const u = R.unit;
  const [view, setView] = useState("chart");
  const [sort, setSort] = useState("original");
  const [sel, setSel] = useState(null);
  const [side, setSide] = useState("compare");
  const [a, setA] = useState(0);
  const [b, setB] = useState(Math.min(1, R.data.length - 1));
  const [guess, setGuess] = useState(null);

  const max = Math.max(...R.data.map((d) => d.value), 1);
  const avg = R.data.reduce((s, d) => s + d.value, 0) / R.data.length;
  const bestIdx = R.data.reduce((p, c, i) => (c.value > R.data[p].value ? i : p), 0);

  const rows = useMemo(() => {
    const r = R.data.map((d, i) => ({ ...d, i }));
    if (sort === "high") r.sort((x, y) => y.value - x.value);
    return r;
  }, [R.data, sort]);

  const vs = (v) => {
    const p = ((v - avg) / avg) * 100;
    return `${Math.abs(p).toFixed(0)}% ${p >= 0 ? "above" : "below"} the average`;
  };

  const readout =
    sel !== null
      ? `${R.data[sel].label}: ${R.data[sel].value} ${u} · ${vs(R.data[sel].value)}`
      : "Click a bar or row to see how it compares with the average.";

  const A = R.data[a];
  const B = R.data[b];
  const diff = B.value - A.value;
  const pct = A.value !== 0 ? (diff / A.value) * 100 : null;
  const predicting = side === "predict" && guess === null;

  const barClass = (i) => {
    let c = "bar";
    if (!predicting && i === bestIdx) c += " bar-top";
    if (sel === i) c += " bar-sel";
    if (guess !== null && side === "predict" && i === guess && i !== bestIdx) c += " bar-miss";
    return c;
  };

  return (
    <section className="view v-dark">
      <div className="wrap">
        <Eyebrow num="05">Results</Eyebrow>
        <h2>{R.caption}</h2>

        <div className="res-grid">
          <div className="dark-card">
            <div className="toolbar">
              <div className="seg" role="group" aria-label="View">
                <button type="button" className={view === "chart" ? "on" : ""} onClick={() => setView("chart")}>
                  Chart
                </button>
                <button type="button" className={view === "table" ? "on" : ""} onClick={() => setView("table")}>
                  Table
                </button>
              </div>
              <div className="seg" role="group" aria-label="Sort">
                <button type="button" className={sort === "original" ? "on" : ""} onClick={() => setSort("original")}>
                  Original order
                </button>
                <button type="button" className={sort === "high" ? "on" : ""} onClick={() => setSort("high")}>
                  High to low
                </button>
              </div>
            </div>

            <p className="readout" aria-live="polite">
              {readout}
            </p>

            {view === "chart" ? (
              <div className="chart" role="img" aria-label="Bar chart of results">
                {rows.map((d) => (
                  <button
                    type="button"
                    className={`bar-row ${sel === d.i ? "sel" : ""}`}
                    key={d.label}
                    onClick={() => setSel(sel === d.i ? null : d.i)}
                  >
                    <span className="bar-label">{d.label}</span>
                    <span className="bar-track">
                      <span className={barClass(d.i)} style={{ width: `${(d.value / max) * 100}%` }} />
                      <span className="avg-line" style={{ left: `${(avg / max) * 100}%` }} />
                    </span>
                    <span className="bar-value">
                      {d.value} {u}
                    </span>
                  </button>
                ))}
                <p className="legend">
                  <i /> Average ({avg.toFixed(1)} {u})
                </p>
              </div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Group</th>
                    <th>Result ({u})</th>
                    <th>Vs. average</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((d) => (
                    <tr
                      key={d.label}
                      className={sel === d.i ? "sel" : ""}
                      onClick={() => setSel(sel === d.i ? null : d.i)}
                    >
                      <td>{d.label}</td>
                      <td>{d.value}</td>
                      <td>
                        {d.value - avg >= 0 ? "+" : ""}
                        {(d.value - avg).toFixed(1)}
                      </td>
                    </tr>
                  ))}
                  <tr className="avg">
                    <td>Average</td>
                    <td>{avg.toFixed(1)}</td>
                    <td>0</td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>

          <div className="dark-card">
            <div className="seg seg-wide" role="group" aria-label="Tool">
              <button type="button" className={side === "compare" ? "on" : ""} onClick={() => setSide("compare")}>
                Compare groups
              </button>
              <button type="button" className={side === "predict" ? "on" : ""} onClick={() => setSide("predict")}>
                Test your prediction
              </button>
            </div>

            {side === "compare" ? (
              <div className="tool">
                <div className="pick">
                  <label>
                    Group 1
                    <select value={a} onChange={(e) => setA(+e.target.value)}>
                      {R.data.map((d, i) => (
                        <option key={d.label} value={i}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Group 2
                    <select value={b} onChange={(e) => setB(+e.target.value)}>
                      {R.data.map((d, i) => (
                        <option key={d.label} value={i}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="cmp">
                  <span className="cmp-big">
                    {diff >= 0 ? "+" : "−"}
                    {Math.abs(diff).toFixed(1)}
                    <small>{u}</small>
                  </span>
                  <span className="cmp-text">
                    {a === b
                      ? "Pick two different groups to compare."
                      : pct === null
                      ? `${B.label} minus ${A.label}`
                      : `${B.label} is ${Math.abs(pct).toFixed(0)}% ${pct >= 0 ? "higher" : "lower"} than ${A.label}.`}
                  </span>
                </div>
              </div>
            ) : (
              <div className="tool">
                <p className="ask">Which group do you think scored highest?</p>
                <div className="guess">
                  {R.data.map((d, i) => (
                    <button
                      type="button"
                      key={d.label}
                      disabled={guess !== null}
                      className={guess === i ? "on" : ""}
                      onClick={() => setGuess(i)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                {guess !== null && (
                  <div className="answer">
                    <strong>
                      {guess === bestIdx ? "Correct." : `Not quite. You picked ${R.data[guess].label}.`}
                    </strong>
                    <span>
                      {R.data[bestIdx].label} was highest at {R.data[bestIdx].value} {u}. The chart now shows it
                      in orange.
                    </span>
                    <button type="button" className="mini" onClick={() => setGuess(null)}>
                      Try again
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <ul className="findings">
          {R.findings.map((f, i) => (
            <li key={i}>
              <span>Finding {i + 1}</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Impact({ P }) {
  return (
    <section className="view v-gray">
      <div className="wrap">
        <Eyebrow num="06">Analysis and Impact</Eyebrow>
        <h2>What it means and what is next</h2>
        <div className="cards-3">
          <article className="panel">
            <h3>Analysis</h3>
            {P.analysis.map((t, i) => (
              <p className="body" key={i}>
                {t}
              </p>
            ))}
          </article>
          <article className="panel panel-accent">
            <h3>Real-world impact</h3>
            <ul className="plain">
              {P.impact.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </article>
          <article className="panel">
            <h3>Future work</h3>
            <ul className="plain">
              {P.future.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </article>
        </div>

        {P.awards.length > 0 && (
          <div className="awards">
            {P.awards.map((a) => (
              <article className="award" key={a.title}>
                <strong>{a.title}</strong>
                <span>{a.org}</span>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Gallery({ P }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  return (
    <section className="view v-white">
      <div className="wrap">
        <Eyebrow num="07">Gallery</Eyebrow>
        <h2>The project in photos · click to enlarge</h2>
        <div className="photos">
          {P.photos.map((p, i) => (
            <button type="button" key={p.src} className="photo" onClick={() => setOpen(i)}>
              <img src={p.src} alt={p.caption} />
              <span>{p.caption}</span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <figure>
            <img src={P.photos[open].src} alt={P.photos[open].caption} />
            <figcaption>{P.photos[open].caption} · press Esc to close</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

function Team({ P }) {
  const num = P.photos.length > 0 ? "08" : "07";
  return (
    <section className="view v-white">
      <div className="wrap">
        <Eyebrow num={num}>The Team</Eyebrow>
        <h2>Who did the work</h2>
        <div className="team">
          {P.team.map((m) => (
            <article className="person" key={m.name}>
              <span className="avatar">
                {m.name
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <div>
                <h3>{m.name}</h3>
                <span className="role">{m.role}</span>
                <p>{m.bio}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="credits">
          <div className="credit-box">
            <h3 className="sub">Mentor and school</h3>
            <p className="body">
              <strong>{P.mentor}</strong>
              <br />
              {P.school}
            </p>
            <h3 className="sub">Acknowledgements</h3>
            <p className="body">{P.acknowledgements}</p>
          </div>
          <details className="credit-box refs-box">
            <summary>References ({P.references.length})</summary>
            <ol className="refs">
              {P.references.map((r, i) => (
                <li key={r}>
                  <span>[{i + 1}]</span>
                  {r}
                </li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </section>
  );
}

/* ---------- app shell ---------- */

export default function App() {
  const P = PROJECT;
  const tabs = ALL_TABS.filter(([id]) => id !== "gallery" || P.photos.length > 0);
  const ids = tabs.map(([id]) => id);
  const names = P.team.map((m) => m.name).join(" & ");

  const fromHash = () => {
    const h = window.location.hash.replace("#", "");
    return ids.includes(h) ? h : "overview";
  };
  const [tab, setTab] = useState(fromHash);

  const go = (id) => {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const onHash = () => setTab(fromHash());
    window.addEventListener("hashchange", onHash);
    const onKey = (e) => {
      const t = e.target.tagName;
      if (t === "INPUT" || t === "SELECT" || t === "TEXTAREA") return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      setTab((cur) => {
        const k = ids.indexOf(cur) + (e.key === "ArrowRight" ? 1 : -1);
        const next = ids[Math.min(Math.max(k, 0), ids.length - 1)];
        window.history.replaceState(null, "", `#${next}`);
        window.scrollTo({ top: 0 });
        return next;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const idx = ids.indexOf(tab);
  const prev = tabs[idx - 1];
  const next = tabs[idx + 1];

  const screens = {
    overview: <Overview P={P} go={go} names={names} />,
    problem: <Problem P={P} />,
    innovation: <Innovation P={P} />,
    method: <Method P={P} />,
    results: <Results P={P} />,
    impact: <Impact P={P} />,
    gallery: <Gallery P={P} />,
    team: <Team P={P} />,
  };

  return (
    <div className="shell">
      <header className="top">
        <button type="button" className="top-brand" onClick={() => go("overview")}>
          <span className="logo-mark" />
          {P.event}
        </button>
        <nav className="top-nav" aria-label="Sections">
          {tabs.map(([id, label]) => (
            <button
              type="button"
              key={id}
              className={tab === id ? "on" : ""}
              aria-current={tab === id ? "page" : undefined}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="stage" key={tab}>
        {screens[tab]}
      </main>

      <nav className="pager" aria-label="Previous and next">
        <button type="button" disabled={!prev} onClick={() => prev && go(prev[0])}>
          {prev ? `← ${prev[1]}` : ""}
        </button>
        <span>
          {pad(idx + 1)} / {pad(tabs.length)} <em>· use ← → keys</em>
        </span>
        <button type="button" disabled={!next} onClick={() => next && go(next[0])}>
          {next ? `${next[1]} →` : ""}
        </button>
      </nav>
    </div>
  );
}