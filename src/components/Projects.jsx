import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="My Projects"
          />
          <span className="project-count">06 <i>PROJECTS</i></span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => {
            return (
              <motion.article
                className={`project-card project-${project.accent}`}
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="project-art">
                  <img
                    src={project.image}
                    alt={`${project.name} website preview`}
                    loading="lazy"
                  />
                  <span className="project-art-label">{project.eyebrow}</span>
                </div>
                <div className="project-card-content">
                  <div className="project-title-line">
                    <h3>{project.name}</h3><ArrowUpRight size={19} />
                  </div>
                  <p>{project.description}</p>
                  {project.role && <p className="project-role">{project.role}</p>}
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      <ExternalLink size={15} /> Live demo
                    </a>
                    <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                      <Github size={15} /> {project.sourceLabel || "Source code"}
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
