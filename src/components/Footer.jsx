import { ArrowUp, Github, Linkedin } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#home"><span className="brand-mark">S.</span><span>{personalInfo.name}</span></a>
        <p>Thoughtful work, built one step at a time.</p>
        <div className="footer-right">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="#contact" aria-label="LinkedIn profile placeholder" title="Add LinkedIn profile URL"><Linkedin size={17} /></a>
          <a className="back-top" href="#home">BACK TO TOP <ArrowUp size={13} /></a>
        </div>
        <span className="footer-copyright">© {new Date().getFullYear()} S. Darmika</span>
      </div>
    </footer>
  );
}
