import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <p className="hero-greeting">Hello, I’m</p>
          <h1>Sunmugananthan Darmika</h1>
          <h2>{personalInfo.role}</h2>
          <p className="hero-description">
            Passionate about building modern, user-friendly web applications with intuitive frontend designs
            and efficient backend solutions. I enjoy turning creative ideas into meaningful digital experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a
              className="button button-outline"
              href="/cv/Sunmugananthan_Darmika_CV.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={17} />
              View CV
            </a>
          </div>
          <div className="hero-socials" aria-label="Social links">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="#contact" aria-label="LinkedIn profile placeholder" title="Add LinkedIn profile URL">
              <Linkedin size={18} />
            </a>
            <a href="#contact" aria-label="Email contact placeholder" title="Add email address">
              <Mail size={18} />
            </a>
          </div>
        </motion.div>
        <motion.div
          className="hero-portrait-column"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
        >
          <div className="portrait-orbit orbit-one" />
          <div className="portrait-orbit orbit-two" />
          <div className="portrait-frame">
            <img
              className="portrait-image"
              src="/profile-photo.png"
              alt="Sunmugananthan Darmika"
            />
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO DISCOVER</span> <ArrowDown size={14} />
      </a>
    </section>
  );
}
