const START = new Date(2023, 1, 1);

const jobs = [
  {
    role: "Software Engineer II",
    company: "Lloyds Technology Centre",
    short: "Lloyds",
    place: "Hyderabad",
    from: new Date(2025, 10, 1),
    to: null,
    dates: "Nov 2025 – present",
    points: [
      <>Built ETL pipeline features on Microsoft SQL Server (T-SQL) for financial data, with validation, error handling and audit trails, reducing processing errors by <b>~25%</b>.</>,
      <>Built CI/CD pipelines with SonarQube analysis and automated test gates, improving deployment reliability by <b>~40%</b>; set up GCP storage and environments, cutting provisioning time by <b>~50%</b>.</>,
      <>Built <b>10+</b> WCAG 2.1 AA components in Interstellar, Lloyds' React design system, tested at <b>85%+</b> coverage, cutting regression defects by <b>~30%</b>.</>,
      <>Ran <b>3+</b> proofs of concept on frameworks and tooling; <b>2</b> were adopted team-wide.</>,
    ],
  },
  {
    role: "Full Stack Engineer",
    company: "Mobius by Gaian",
    short: "Mobius",
    place: "Hyderabad",
    from: new Date(2024, 9, 1),
    to: new Date(2025, 10, 1),
    dates: "Oct 2024 – Nov 2025",
    points: [
      <>Published and maintained versioned Node.js packages used across the platform.</>,
      <>Contributed to a low-code JSON-to-app platform in Svelte/SvelteKit (SSR, CSR, SSG), speeding up prototype delivery by <b>~50%</b>.</>,
      <>Led R&D on a custom JavaScript UI framework, cutting bundle size by <b>~90%</b> and deployment time by <b>10 minutes</b> compared with Svelte.</>,
      <>Led a team of <b>4</b> engineers through sprint planning and code reviews.</>,
    ],
  },
  {
    role: "Software Engineer",
    company: "Navtech",
    short: "Navtech",
    place: "Hyderabad",
    from: new Date(2023, 1, 1),
    to: new Date(2024, 9, 1),
    dates: "Feb 2023 – Oct 2024",
    points: [
      <>Built REST APIs and WebSocket endpoints in Node.js and Express for an applicant tracking system, designing schemas across <b>3+</b> services.</>,
      <>Built its Next.js frontend from scratch (SSR, lazy loading, prefetching), improving page load speed by <b>~40%</b>.</>,
      <>Built a browser extension that automated candidate data entry, saving <b>5 hours</b> a week.</>,
    ],
  },
];

const projects = [
  {
    name: "RAG document Q&A",
    href: "https://github.com/Sanskar123456789/rag",
    stack: "Node.js, Ollama, vector search",
    text: "A retrieval-augmented generation pipeline built from scratch: overlapping document chunks, local embeddings, cosine-similarity retrieval, and answers grounded in the source documents with citations.",
  },
  {
    name: "StartDate and Powered By",
    stack: "TypeScript, Next.js, Node.js, Express",
    text: "Client products at Navtech. Built the REST APIs and connected them to the Next.js frontends.",
  },
  {
    name: "RetroTax and PDX",
    stack: "TypeScript, Angular",
    text: "Client products at Navtech. Migrated a WebScreen application, built an Angular plugin for RetroTax, and fixed and extended PDX.",
  },
];

const skills = [
  ["Backend and data", "Node.js, Express, REST APIs, WebSockets, ETL pipelines, Microsoft SQL Server (T-SQL), MongoDB"],
  ["Frontend", "TypeScript, React, Next.js, Angular, Svelte, SvelteKit, Web Components, HTML, CSS, SCSS"],
  ["Testing and delivery", "Jest, React Testing Library, CI/CD, SonarQube, Git, Google Cloud Platform"],
  ["Standards", "WCAG 2.1 AA accessibility, design systems, regulated change management"],
];

const months = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());

function Timeline() {
  const now = new Date();
  const total = months(START, now);
  const years = [];
  for (let y = START.getFullYear() + 1; y <= now.getFullYear(); y++) years.push(y);
  const ordered = [...jobs].reverse();
  return (
    <figure className="timeline" aria-label="Career timeline from February 2023 to today">
      <div className="track">
        {ordered.map((j, i) => {
          const len = months(j.from, j.to || now);
          return (
            <div key={j.company} className={`seg seg-${i}`} style={{ flexGrow: len }}>
              <span className="seg-name"><span className="full">{j.company}</span><span className="short">{j.short}</span></span>
              <span className="seg-len">{len} mo<span className="full">nths</span></span>
            </div>
          );
        })}
      </div>
      <div className="ticks" aria-hidden="true">
        <span style={{ left: 0 }}>Feb 2023</span>
        {years.map((y) => (
          <span key={y} style={{ left: `${(months(START, new Date(y, 0, 1)) / total) * 100}%` }}>{y}</span>
        ))}
      </div>
    </figure>
  );
}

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
          <h1>Sanskar Agarwal</h1>
          <p className="lede">
            Full stack engineer with {exp} of experience in TypeScript, React, Node.js and SQL Server.
            I build data pipelines, APIs and accessible interfaces for regulated banking at Lloyds Technology Centre.
          </p>
          <p className="avail">
            Based in Hyderabad. Open to relocating to Amsterdam, Berlin, Munich, Singapore or Dubai.
          </p>
          <div className="actions">
            <a className="btn primary" href="/sanskar_resume.pdf" download>Download CV</a>
            <a className="btn" href="mailto:sanskar.nav02@gmail.com">Email me</a>
          </div>
          <Timeline />
        </section>

        <section id="work" className="wrap block">
          <h2>Work</h2>
          {jobs.map((j) => (
            <article key={j.company} className="row">
              <div className="meta">
                <p className="dates">{j.dates}</p>
                <p>{j.place}</p>
              </div>
              <div>
                <h3>{j.role}, {j.company}</h3>
                <ul>{j.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section id="projects" className="wrap block">
          <h2>Projects</h2>
          {projects.map((p) => (
            <article key={p.name} className="row">
              <div className="meta"><p>{p.stack}</p></div>
              <div>
                <h3>{p.href ? <a href={p.href} target="_blank" rel="noreferrer">{p.name}</a> : p.name}</h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="skills" className="wrap block">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k} className="row">
                <dt className="meta">{k}</dt>
                <dd>{v}</dd>
              </div>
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
