import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const projects = [
  {
    title: "Family Tree Visualizer",
    description:
      "An interactive family tree application for creating and exploring relationships. Built with Next.js, React Flow, Neo4j and PostgreSQL.",
    technologies: ["Next.js", "React Flow", "Neo4j", "PostgreSQL", "Drizzle"],
    live: "https://family-tree-visualizer.arjunprasad.com.np/",
    source: "https://github.com/arjunpsdchaudhary/family-tree-visualizer",
  },
  {
    title: "LearnHub",
    description:
      "A learning management system with separate learning workflows for students and instructors.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Mongoose"],
    live: "https://github.com/arjunpsdchaudhary/learnhub",
    source: "https://github.com/arjunpsdchaudhary/learnhub",
  },
];

export default function Home() {
  return (
    <main className="page">
      <header className="header">
        <a className="brand" href="#home">Arjun Chaudhary</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="intro" id="home">
        <div className="intro-copy">
          <p className="eyebrow">DEVELOPER · BUTWAL, NEPAL</p>
          <h1>Hi, I’m Arjun.</h1>
          <p className="summary">
            I’m a full-stack developer and BTech IT student. I enjoy building
            web applications, working across frontend and backend, and learning
            how the pieces fit together.
          </p>
          <div className="intro-links">
            <a href="#projects" className="primary-link">See my work <span>↓</span></a>
            <a href="mailto:arjunpsd2020@gmail.com">Get in touch <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="portrait">
          <Image
            src="/arjun.jpeg"
            alt="Arjun Chaudhary"
            width={420}
            height={520}
            priority
            className="portrait-image"
          />
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects</h2>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project" key={project.title}>
              <span className="project-number">0{index + 1}</span>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="technologies">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a href={project.live} target="_blank" rel="noreferrer">
                    {index === 0 ? "Live website" : "Project repository"} <ArrowUpRight size={15} />
                  </a>
                  <a href={project.source} target="_blank" rel="noreferrer">
                    <Github size={15} /> Source code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2>I like building things<br />and understanding how they work.</h2>
        <p>
          Most of my work is with React and Next.js. I’ve built applications
          involving authentication, APIs, databases and interactive interfaces.
          I use AI tools as part of my workflow, while taking time to understand,
          review and improve the code I ship.
        </p>
        <p className="skills">
          React · Next.js · TypeScript · Node.js · PostgreSQL · MongoDB · Neo4j · Git
        </p>
      </section>

      <footer className="footer" id="contact">
        <div>
          <p className="eyebrow">CONTACT</p>
          <h2>Have something in mind?</h2>
          <a href="mailto:arjunpsd2020@gmail.com">arjunpsd2020@gmail.com <ArrowUpRight size={15} /></a>
        </div>
        <div className="social-links">
          <a href="https://github.com/arjunpsdchaudhary" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Arjun Chaudhary</p>
      </footer>
    </main>
  );
}
