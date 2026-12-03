import { motion } from "framer-motion";
import { softSkills } from "../data/portfolioData";

export default function SoftSkills() {
  return (
    <div className="soft-skills-subsection">
      <h3>Soft Skills</h3>
      <div className="soft-skill-list">
        {softSkills.map((skill, index) => (
          <motion.div
            className="soft-skill-card"
            key={skill}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
          >
            <span>{skill}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
