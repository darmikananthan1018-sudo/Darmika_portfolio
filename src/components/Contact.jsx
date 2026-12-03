import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const contactDetails = [
  {
    label: "Full Name",
    value: "Sunmugananthan Darmika",
    Icon: UserRound,
  },
  {
    label: "Email Address",
    value: "darmikananthan1018@gmail.com",
    href: "mailto:darmikananthan1018@gmail.com",
    Icon: Mail,
  },
  {
    label: "Phone Number",
    value: "0740955294",
    href: "tel:0740955294",
    Icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/darmika-sunmukanathan-darmika-sunmukanathan-05b0a341a",
    href: "https://linkedin.com/in/darmika-sunmukanathan-darmika-sunmukanathan-05b0a341a",
    external: true,
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/darmikananthan1018-sudo",
    href: "https://github.com/darmikananthan1018-sudo",
    external: true,
    Icon: Github,
  },
];

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <SectionHeading eyebrow="CONTACT" title="Contact information." />
          <div className="contact-info-grid">
            {contactDetails.map(({ label, value, href, external, Icon }, index) => {
              const Card = href ? "a" : "div";
              return (
                <motion.div
                  className="contact-info-item"
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                >
                  <Card
                    className="contact-info-card"
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    <span className="contact-info-icon"><Icon size={18} /></span>
                    <span className="contact-info-copy">
                      <span className="eyebrow">{label}</span>
                      <span className="contact-info-value">{value}</span>
                    </span>
                    {external && <ArrowUpRight className="contact-info-arrow" size={15} />}
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
