import { motion } from "framer-motion";
import {
  Braces, Code2, Cpu, Database, Globe2, MessageSquareText, ShieldCheck, Sparkles,
} from "lucide-react";
import {
  siCss, siFastapi, siGit, siGithub, siHtml5, siJavascript, siMysql, siPydantic,
  siPython, siRailway, siReact, siSqlalchemy, siSqlite, siSwagger, siTidb, siVercel, siVite,
} from "simple-icons";
import SoftSkills from "./SoftSkills";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/portfolioData";

const technologyLogos = {
  python: siPython,
  javascript: siJavascript,
  html5: siHtml5,
  css3: siCss,
  react: siReact,
  vite: siVite,
  fastapi: siFastapi,
  sqlalchemy: siSqlalchemy,
  pydantic: siPydantic,
  mysql: siMysql,
  sqlite: siSqlite,
  tidb: siTidb,
  git: siGit,
  github: siGithub,
  vercel: siVercel,
  railway: siRailway,
  swagger: siSwagger,
};

const skillIcons = {
  api: Globe2,
  code: Code2,
  cpu: Cpu,
  database: Database,
  prompt: MessageSquareText,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading
          title="Skills & Technologies"
          centered
        />
        <div className="skill-groups">
          {skillGroups.map((group, groupIndex) => (
            <motion.article
              className="skill-group"
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: groupIndex * 0.05 }}
            >
              <div className="skill-group-heading">
                <h3>{group.title}</h3>
              </div>
              <div className="skill-list">
                {group.skills.map((skill) => {
                  const logo = skill.logo ? technologyLogos[skill.logo] : null;
                  const Icon = skillIcons[skill.icon] ?? Braces;
                  return (
                    <div className="skill-chip" key={skill.name}>
                      {logo ? (
                        <svg
                          className="skill-logo"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d={logo.path} />
                        </svg>
                      ) : (
                        <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                      )}
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
        <SoftSkills />
      </div>
    </section>
  );
}
