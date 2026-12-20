import { useEffect, useMemo, useRef, useState } from "react";

const START = new Date(2023, 1, 1);
const months = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());

const jobs = [
  {
    id: "navtech",
    role: "Software Engineer",
    company: "Navtech",
    short: "Navtech",
    from: new Date(2023, 1, 1),
    to: new Date(2024, 9, 1),
    dates: "Feb 2023 – Oct 2024",
    points: [
      { t: <>Built REST APIs and WebSocket endpoints in Node.js and Express for an applicant tracking system, designing schemas across <b>3+</b> services.</>, k: ["Node.js", "REST APIs"] },
      { t: <>Built its Next.js frontend from scratch (SSR, lazy loading, prefetching), improving page load speed by <b>~40%</b>.</>, k: ["Next.js", "React", "TypeScript"] },
      { t: <>Worked on Angular client apps: migrated a WebScreen application, built a plugin for RetroTax, and fixed and extended PDX.</>, k: ["Angular", "TypeScript"] },
      { t: <>Built a browser extension that automated candidate data entry, saving <b>5 hours</b> a week.</>, k: [] },
    ],
  },
  {
    id: "mobius",
    role: "Full Stack Engineer",
    company: "Mobius by Gaian",
    short: "Mobius",
    from: new Date(2024, 9, 1),
    to: new Date(2025, 10, 1),
    dates: "Oct 2024 – Nov 2025",
    points: [
      { t: <>Published and maintained versioned Node.js packages used across the platform.</>, k: ["Node.js"] },
      { t: <>Contributed to a low-code JSON-to-app platform in Svelte/SvelteKit (SSR, CSR, SSG), speeding up prototype delivery by <b>~50%</b>.</>, k: ["Svelte", "TypeScript"] },
      { t: <>Led R&D on a custom JavaScript UI framework, cutting bundle size by <b>~90%</b> and deployment time by <b>10 minutes</b> compared with Svelte.</>, k: ["Leadership"] },
      { t: <>Led a team of <b>4</b> engineers through sprint planning and code reviews.</>, k: ["Leadership"] },
    ],
  },
  {
    id: "lloyds",
    role: "Software Engineer II",
    company: "Lloyds Technology Centre",
    short: "Lloyds",
    from: new Date(2025, 10, 1),
    to: null,
    dates: "Nov 2025 – present",
    points: [
      { t: <>Built ETL pipeline features on Microsoft SQL Server (T-SQL) for financial data, with validation, error handling and audit trails, reducing processing errors by <b>~25%</b>.</>, k: ["SQL Server"] },
      { t: <>Built CI/CD pipelines with SonarQube analysis and automated test gates, improving deployment reliability by <b>~40%</b>; set up GCP environments, cutting provisioning time by <b>~50%</b>.</>, k: ["CI/CD", "Testing"] },
      { t: <>Built <b>10+</b> WCAG 2.1 AA components in Interstellar, Lloyds' React design system, tested at <b>85%+</b> coverage, cutting regression defects by <b>~30%</b>.</>, k: ["React", "TypeScript", "Accessibility", "Testing"] },
      { t: <>Ran <b>3+</b> proofs of concept on frameworks and tooling; <b>2</b> were adopted team-wide.</>, k: [] },
    ],
  },
];

const SKILLS = ["Node.js", "SQL Server", "REST APIs", "React", "Next.js", "TypeScript", "Angular", "Svelte", "CI/CD", "Testing", "Accessibility", "Leadership"];

const skillGroups = [
  ["Backend and data", "Node.js, Express, REST APIs, WebSockets, ETL pipelines, Microsoft SQL Server (T-SQL), MongoDB"],
  ["Frontend", "TypeScript, React, Next.js, Angular, Svelte, SvelteKit, Web Components, HTML, CSS, SCSS"],
  ["Testing and delivery", "Jest, React Testing Library, CI/CD, SonarQube, Git, Google Cloud Platform"],
  ["Standards", "WCAG 2.1 AA accessibility, design systems, regulated change management"],
];

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const f = (e) => setR(e.matches);
    m.addEventListener?.("change", f);
    return () => m.removeEventListener?.("change", f);
  }, []);
  return r;
}

/* ---------- Work: timeline + skill filter ---------- */

function Work() {
  const now = new Date();
  const total = months(START, now);
  const [active, setActive] = useState("lloyds");
  const [skill, setSkill] = useState(null);
  const [grown, setGrown] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGrown(true), 120); return () => clearTimeout(t); }, []);

  const counts = useMemo(() => Object.fromEntries(jobs.map((j) => [j.id, skill ? j.points.filter((p) => p.k.includes(skill)).length : null])), [skill]);

  const pickSkill = (s) => {
    const next = skill === s ? null : s;
    setSkill(next);
    if (next && !jobs.find((j) => j.id === active).points.some((p) => p.k.includes(next))) {
      const hit = [...jobs].reverse().find((j) => j.points.some((p) => p.k.includes(next)));
      if (hit) setActive(hit.id);
    }
  };

  const job = jobs.find((j) => j.id === active);
  const years = [];
  for (let y = START.getFullYear() + 1; y <= now.getFullYear(); y++) years.push(y);

  return (
    <section id="work" className="wrap block">
      <h2>Work</h2>
      <p className="hint">Pick a role on the timeline, or a skill to see where I've used it.</p>

      <div className="chips" role="group" aria-label="Filter by skill">
        {SKILLS.map((s) => (
          <button key={s} className={`chip ${skill === s ? "on" : ""}`} aria-pressed={skill === s} onClick={() => pickSkill(s)}>{s}</button>
        ))}
      </div>

      <div className={`timeline ${grown ? "grown" : ""}`}>
        <div className="track" role="tablist" aria-label="Roles">
          {jobs.map((j, i) => {
            const len = months(j.from, j.to || now);
            const c = counts[j.id];
            return (
              <button
                key={j.id}
                role="tab"
                aria-selected={active === j.id}
                aria-controls="role-panel"
                className={`seg seg-${i} ${active === j.id ? "active" : ""} ${c === 0 ? "dim" : ""}`}
                style={{ flexGrow: len, transitionDelay: `${i * 140}ms` }}
                onClick={() => setActive(j.id)}
              >
                <span className="seg-name"><span className="full">{j.company}</span><span className="short">{j.short}</span></span>
                <span className="seg-len">{len} mo<span className="full">nths</span>{c ? <span className="badge">{c} match{c > 1 ? "es" : ""}</span> : null}</span>
              </button>
            );
          })}
        </div>
        <div className="ticks" aria-hidden="true">
          <span style={{ left: 0 }}>Feb 2023</span>
          {years.map((y) => <span key={y} style={{ left: `${(months(START, new Date(y, 0, 1)) / total) * 100}%` }}>{y}</span>)}
        </div>
      </div>

      <div id="role-panel" role="tabpanel" className="panel" key={active}>
        <div className="row">
          <div className="meta"><p className="dates">{job.dates}</p><p>Hyderabad</p></div>
          <div>
            <h3>{job.role}, {job.company}</h3>
            <ul>
              {job.points.map((p, i) => {
                const hit = skill && p.k.includes(skill);
                return <li key={i} className={skill ? (hit ? "hit" : "miss") : ""} style={{ animationDelay: `${i * 60}ms` }}>{p.t}</li>;
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- RAG demo ---------- */

const DOCS = [
  { name: "policy.md", chunks: ["Refunds within 30 days", "Proof of purchase needed", "Gift cards excluded"] },
  { name: "faq.md", chunks: ["Refunds take 5–7 working days", "Track orders in account", "Change address before dispatch"] },
  { name: "terms.md", chunks: ["Prices include VAT", "Governing law: NL"] },
];
const POINTS = [
  [62, 70], [92, 178], [250, 178],
  [190, 78], [300, 52], [335, 150],
  [235, 28], [318, 100],
];
const QUERY = [118, 110];
const QUESTION = "How long do I have to get a refund, and how long does it take?";
const ANSWER = ["You can ask for a refund within 30 days of purchase ", "[policy.md]", ", and it is paid out in 5–7 working days ", "[faq.md]", "."];
const STAGES = ["Chunk", "Embed", "Retrieve", "Answer"];

function RagDemo() {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const timer = useRef(null);

  const flat = DOCS.flatMap((d, di) => d.chunks.map((c) => ({ c, d: d.name, di })));
  const scored = flat.map((f, i) => {
    const [x, y] = POINTS[i];
    const dist = Math.hypot(x - QUERY[0], y - QUERY[1]);
    return { ...f, i, x, y, score: Math.max(0, 1 - dist / 420) };
  });
  const top = [...scored].sort((a, b) => b.score - a.score).slice(0, 3).map((s) => s.i);

  useEffect(() => {
    if (!playing) return;
    if (stage >= 3) { setPlaying(false); return; }
    timer.current = setTimeout(() => setStage((s) => s + 1), stage < 0 ? 150 : reduced ? 400 : 1700);
    return () => clearTimeout(timer.current);
  }, [playing, stage, reduced]);

  const run = () => { setStage(-1); setPlaying(true); };

  return (
    <div className={`rag stage-${stage}`}>
      <div className="rag-head">
        <p className="q"><span className="q-label">Question</span> {QUESTION}</p>
        <div className="rag-controls">
          <button className="btn primary sm" onClick={run}>{stage >= 3 ? "Run again" : playing ? "Running…" : "Run the pipeline"}</button>
          <ol className="steps" aria-label="Pipeline steps">
            {STAGES.map((s, i) => (
              <li key={s}>
                <button className={stage === i ? "now" : stage > i ? "done" : ""} onClick={() => { setPlaying(false); setStage(i); }} aria-current={stage === i ? "step" : undefined}>
                  {i + 1}. {s}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="rag-body">
        <div className="docs" aria-label="Source documents">
          {DOCS.map((d, di) => (
            <div key={d.name} className="doc">
              <p className="doc-name">{d.name}</p>
              <div className="doc-chunks">
                {d.chunks.map((c, ci) => {
                  const idx = flat.findIndex((f) => f.c === c);
                  return <span key={c} className={`chunk ${top.includes(idx) && stage >= 2 ? "picked" : ""}`} style={{ transitionDelay: `${(di * 3 + ci) * 70}ms` }}>{c}</span>;
                })}
              </div>
            </div>
          ))}
        </div>

        <svg className="space" viewBox="0 0 380 210" role="img" aria-label="Chunks placed in embedding space; the question lands next to the most relevant ones">
          <rect x="0" y="0" width="380" height="210" rx="4" className="space-bg" />
          {stage >= 2 && top.map((i) => {
            const s = scored[i];
            return (
              <g key={i} className="link">
                <line x1={QUERY[0]} y1={QUERY[1]} x2={s.x} y2={s.y} />
                <text x={(QUERY[0] + s.x) / 2 + 4} y={(QUERY[1] + s.y) / 2 - 4}>{s.score.toFixed(2)}</text>
              </g>
            );
          })}
          {scored.map((s) => (
            <g key={s.i} className={`pt doc-${s.di} ${stage >= 1 ? "in" : ""} ${stage >= 2 && top.includes(s.i) ? "near" : ""}`} style={{ transitionDelay: `${s.i * 60}ms` }}>
              <circle cx={s.x} cy={s.y} r="7" />
            </g>
          ))}
          {stage >= 2 && (
            <g className="query">
              <circle cx={QUERY[0]} cy={QUERY[1]} r="14" className="ring" />
              <circle cx={QUERY[0]} cy={QUERY[1]} r="7" />
              <text x={QUERY[0] - 20} y={QUERY[1] + 5} textAnchor="end">question</text>
            </g>
          )}
          {stage < 1 && <text x="190" y="110" textAnchor="middle" className="empty">Embedding space</text>}
        </svg>
      </div>

      <div className="answer" aria-live="polite">
        {stage >= 3 ? (
          <p>{ANSWER.map((a, i) => a.startsWith("[") ? <cite key={i}>{a}</cite> : <span key={i}>{a}</span>)}</p>
        ) : (
          <p className="muted">{stage === 2 ? "Top 3 chunks retrieved. Generating a grounded answer…" : stage === 1 ? "Each chunk becomes a vector. Similar meaning lands close together." : stage === 0 ? "Documents are split into overlapping chunks." : "Press run to watch a question go through the pipeline."}</p>
        )}
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

const HomePage = () => {
  const yrs = months(START, new Date()) / 12;
  const exp = yrs >= 4 ? `${Math.floor(yrs)}+ years` : "nearly 4 years";
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">Sanskar Agarwal</a>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="wrap hero">
          <h1 aria-label="Sanskar Agarwal">
            {"Sanskar Agarwal".split("").map((ch, i) => <span key={i} className="ch" style={{ animationDelay: `${i * 35}ms` }} aria-hidden="true">{ch === " " ? "\u00a0" : ch}</span>)}
          </h1>
          <p className="lede">
            Full stack engineer with {exp} of experience in TypeScript, React, Node.js and SQL Server.
            I build data pipelines, APIs and accessible interfaces for regulated banking at Lloyds Technology Centre.
          </p>
          <p className="avail">Based in Hyderabad. Open to relocating to Amsterdam, Berlin, Munich, Singapore or Dubai.</p>
          <div className="actions">
            <a className="btn primary" href="/sanskar_resume.pdf" download>Download CV</a>
            <a className="btn" href="mailto:sanskar.nav02@gmail.com">Email me</a>
          </div>
        </section>

        <Work />

        <section id="projects" className="wrap block">
          <h2>Projects</h2>
          <div className="row">
            <div className="meta"><p>Node.js, Ollama, vector search</p></div>
            <div>
              <h3><a href="https://github.com/Sanskar123456789/rag" target="_blank" rel="noreferrer">RAG document Q&A</a></h3>
              <p>A retrieval-augmented generation pipeline I built from scratch. This is how it answers a question, step by step.</p>
            </div>
          </div>
          <RagDemo />
          <div className="row more">
            <div className="meta"><p>TypeScript, Next.js, Node.js</p></div>
            <div>
              <h3>StartDate and Powered By</h3>
              <p>Client products at Navtech. Built the REST APIs and connected them to the Next.js frontends.</p>
            </div>
          </div>
        </section>

        <section id="skills" className="wrap block">
          <h2>Skills</h2>
          <dl className="skills">
            {skillGroups.map(([k, v]) => (
              <div key={k} className="row"><dt className="meta">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>

        <section className="wrap block">
          <h2>Education</h2>
          <div className="row">
            <div className="meta"><p className="dates">2019 – 2022</p></div>
            <div>
              <h3>Bachelor of Computer Applications, University of Lucknow</h3>
              <p>Java Full Stack Development certificate, Simplilearn, 2023.</p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Contact</h2>
          <a className="mail" href="mailto:sanskar.nav02@gmail.com">sanskar.nav02@gmail.com</a>
          <ul className="links">
            <li><a href="https://www.linkedin.com/in/sanskar-agarwal-96654022b/" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/Sanskar123456789" target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href="/sanskar_resume.pdf" download>CV (PDF)</a></li>
          </ul>
          <p className="small">© {new Date().getFullYear()} Sanskar Agarwal</p>
        </div>
      </footer>
    </>
  );
};

export default HomePage;
