import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading title="About Me" />
          <p className="about-copy">
            I am a passionate Full Stack Developer with hands-on experience in building modern web applications using{" "}
            <strong> React, Python, FastAPI, and MySQL</strong>. I am skilled in{" "}
            <strong>REST API development, database management, AI integration, and web application deployment</strong>. I am also skilled in using{" "}
            <strong>AI tools and prompt engineering</strong>. Beyond technology, I enjoy creative arts, handmade crafts, and exploring new ideas that enhance my creativity and problem-solving skills.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
