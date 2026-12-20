import { Link as ScrollLink } from "react-scroll";

const jobs = [
  {
    id: 1,
    role: "Software Engineer II",
    company: "Lloyds Technology Centre",
    dates: "Nov 2025 - Present",
    points: [
      "Built ETL pipeline features on Microsoft SQL Server for financial data, with validation and audit trails, reducing processing errors by ~25%.",
      "Built CI/CD pipelines with SonarQube and automated test gates, improving deployment reliability by ~40%.",
      "Built 10+ WCAG 2.1 AA components in Interstellar, Lloyds' React design system, at 85%+ test coverage.",
    ],
  },
  {
    id: 2,
    role: "Full Stack Engineer",
    company: "Mobius by Gaian",
    dates: "Oct 2024 - Nov 2025",
    points: [
      "Led R&D on a custom JavaScript UI framework, cutting bundle size by ~90% compared with Svelte.",
      "Contributed to a low-code JSON-to-app platform in Svelte/SvelteKit and published versioned Node.js packages.",
      "Led a team of 4 engineers through sprint planning and code reviews.",
    ],
  },
  {
    id: 3,
    role: "Software Engineer",
    company: "Navtech",
    dates: "Feb 2023 - Oct 2024",
    points: [
      "Built REST APIs and WebSocket endpoints in Node.js and Express for an applicant tracking system.",
      "Built its Next.js frontend from scratch, improving page load speed by ~40%.",
    ],
  },
];

const Experience = () => {
  return (
    <section
      name="Experience"
      className="relative w-full text-white h-unset md:min-h-screen"
    >
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full md:min-h-screen">
        <div className="pb-8">
          <h2 className="text-4xl sm:text-5xl font-bold inline border-b-4 border-primary-color/40">
            Experience
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {jobs.map(({ id, role, company, dates, points }) => (
            <div key={id} className="border-l-4 border-primary-color/60 pl-4">
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                <h3 className="text-xl font-semibold">
                  {role} <span className="text-primary-color">| {company}</span>
                </h3>
                <p className="text-gray-400 text-sm">{dates}</p>
              </div>
              <ul className="list-disc pl-5 mt-2 text-gray-300 space-y-1">
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <ScrollLink
        to="Projects"
        smooth
        duration={500}
        className="absolute bottom-2 -left-full md:left-1/2 md:-translate-x-1/2 cursor-pointer hover:text-primary-color"
      >
        <i className="bx bx-chevron-down text-7xl text-gray-400 animate-bounce font hover:text-primary-color"></i>
      </ScrollLink>
    </section>
  );
};

export default Experience;
