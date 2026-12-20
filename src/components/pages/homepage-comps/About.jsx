import { Link as ScrollLink } from "react-scroll";

const About = () => {
  return (
    <section
      name="About"
      className="relative w-full md:h-screen text-white h-unset"
    >
      <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full text-lg">
        <div className="pb-8">
          <h2 className="text-4xl sm:text-5xl font-bold inline border-b-4 border-primary-color/40">
            About me
          </h2>
        </div>

        <p className="mb-4 py-6">
          Hey! I'm Sanskar, a Full Stack Engineer based in Hyderabad. On the
          back end I build REST APIs, WebSocket services and ETL pipelines with
          Node.js, Express, Microsoft SQL Server and MongoDB. On the front end
          I've shipped production work in React, Next.js, Angular, Svelte and
          Web Components, including accessible design-system components built
          to WCAG 2.1 AA.
        </p>

        <p>
          I've worked in regulated banking delivery, led a team of four
          engineers, and recently built a RAG document Q&A system from scratch
          in Node.js. I'm open to relocating to the Netherlands, Germany,
          Singapore or the UAE.
        </p>
      </div>

      <ScrollLink
        to="Experience"
        smooth
        duration={500}
        className="absolute bottom-2 -left-full md:left-1/2 md:-translate-x-1/2 cursor-pointer hover:text-primary-color"
      >
        <i className="bx bx-chevron-down text-7xl text-gray-400 animate-bounce font hover:text-primary-color"></i>
      </ScrollLink>
    </section>
  );
};

export default About;
