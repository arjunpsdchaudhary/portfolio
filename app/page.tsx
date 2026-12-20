"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MoveUpRight,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Family Tree Visualizer",
    category: "Full-stack application",
    description:
      "A web application for building and exploring family relationships through an interactive visual tree. Built with a graph database and a relational data layer.",
    stack: ["Next.js", "React", "Neo4j", "PostgreSQL", "Drizzle", "React Flow"],
    href: "https://family-tree-visualizer.arjunprasad.com.np/",
    repo: "https://github.com/arjunpsdchaudhary/family-tree-visualizer",
    kind: "family",
  },
  {
    number: "02",
    name: "LearnHub",
    category: "Learning management system",
    description:
      "A learning management system project focused on bringing course and learning workflows into one web application.",
    stack: ["Next.js", "React", "TypeScript", "MongoDB", "Mongoose", "Zod"],
    href: "https://github.com/arjunpsdchaudhary/learnhub",
    repo: "https://github.com/arjunpsdchaudhary/learnhub",
    kind: "learn",
  },
];

const capabilities = [
  { title: "Frontend", detail: "React · Next.js · TypeScript · CSS" },
  { title: "Backend", detail: "API design · Authentication · Server logic" },
  { title: "Data", detail: "PostgreSQL · MongoDB · Neo4j · Drizzle" },
  { title: "Workflow", detail: "Git · GitHub · Postman · AI-assisted development" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Arjun Chaudhary home">
          <span className="wordmark-mark">A.</span>
          <span>Arjun Chaudhary</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="https://github.com/arjunpsdchaudhary" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> DEVELOPER · BUTWAL, NEPAL</div>
          <h1>I build things<br />for the <em>web.</em></h1>
          <p className="hero-intro">
            I’m Arjun — a full-stack developer and BTech IT student interested
            in building useful products, understanding how they work, and
            making the details feel right.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <ArrowDown size={16} /></a>
            <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <aside className="hero-note" aria-label="A little about my work">
          <div className="note-topline"><span>01 / 03</span><span>WHAT I DO</span></div>
          <div className="note-graphic" aria-hidden="true">
            <div className="graphic-window">
              <div className="graphic-window-bar"><i /><i /><i /></div>
              <div className="graphic-lines"><b /><b /><b /></div>
              <div className="graphic-nodes"><span /><span /><span /><span /></div>
              <div className="graphic-connector connector-one" />
              <div className="graphic-connector connector-two" />
              <div className="graphic-connector connector-three" />
            </div>
          </div>
          <p className="note-label">FROM INTERFACE TO DATABASE</p>
          <p className="note-copy">I enjoy connecting the pieces that turn an idea into a working application.</p>
        </aside>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div><span className="eyebrow">SELECTED WORK</span><h2>Projects with a purpose.</h2></div>
          <p>A couple of things I’ve built, from the data model to the interface.</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-art project-art-${project.kind}`} aria-hidden="true">
                {project.kind === "family" ? (
                  <div className="family-preview">
                    <div className="family-card family-card-top"><span className="avatar avatar-one">A</span><span><b>Family</b><small>Root member</small></span></div>
                    <div className="family-branch"><i /><i /></div>
                    <div className="family-row">
                      <div className="family-card"><span className="avatar avatar-two">M</span><span><b>Member</b><small>Parent</small></span></div>
                      <div className="family-card"><span className="avatar avatar-three">S</span><span><b>Member</b><small>Parent</small></span></div>
                    </div>
                    <div className="family-caption">INTERACTIVE RELATIONSHIP MAP</div>
                  </div>
                ) : (
                  <div className="learn-preview">
                    <div className="learn-sidebar"><span className="learn-logo">L.</span><i /><i /><i /><i /></div>
                    <div className="learn-content">
                      <div className="learn-welcome">Your learning space</div>
                      <div className="learn-subtitle">Keep making progress.</div>
                      <div className="learn-course-grid"><div /><div /><div /></div>
                      <div className="learn-progress"><span /><b /></div>
                    </div>
                    <div className="learn-caption">LEARNING MANAGEMENT SYSTEM</div>
                  </div>
                )}
              </div>
              <div className="project-info">
                <div className="project-meta"><span>{project.number}</span><span>{project.category}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <div className="project-links">
                  <a href={project.href} target="_blank" rel="noreferrer">{project.kind === "family" ? "View live project" : "View project"} <ArrowUpRight size={16} /></a>
                  <a className="repo-link" href={project.repo} target="_blank" rel="noreferrer"><Github size={16} /> Source code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-wrap about-grid">
          <div className="about-heading"><span className="eyebrow">A LITTLE ABOUT ME</span><h2>Curious by nature.<br /><em>Builder</em> by habit.</h2></div>
          <div className="about-body">
            <p className="about-lead">I like understanding how things fit together — not just making a screen look right, but figuring out the data, logic and decisions behind it.</p>
            <p>I work mainly with React and Next.js, and enjoy taking ideas from a rough concept to a deployed application. I use documentation and modern development tools to learn, move faster and solve problems thoughtfully.</p>
            <div className="capability-list">
              {capabilities.map((item) => <div className="capability" key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
        <div className="contact-row">
          <h2>Let’s make<br /><em>something useful.</em></h2>
          <div className="contact-actions">
            <a className="button button-light" href="https://github.com/arjunpsdchaudhary" target="_blank" rel="noreferrer"><Github size={17} /> Find me on GitHub <ArrowUpRight size={16} /></a>
            <a className="contact-secondary" href="https://github.com/arjunpsdchaudhary?tab=repositories" target="_blank" rel="noreferrer">Browse all repositories <ArrowRight size={15} /></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">A.</span><span>Arjun Chaudhary</span></a>
        <span>Designed & built with care.</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
