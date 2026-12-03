import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Award, Building2, CalendarDays, FileImage, GraduationCap, Maximize2, X,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications, education } from "../data/portfolioData";

function CertificateImage({ certificate, unavailable, onUnavailable, large = false }) {
  if (unavailable) {
    return (
      <div className={`certificate-image-unavailable${large ? " is-large" : ""}`} role="status">
        <FileImage size={large ? 30 : 24} strokeWidth={1.5} aria-hidden="true" />
        <span>Certificate image unavailable</span>
      </div>
    );
  }

  return (
    <img
      className={large ? "certificate-modal-image" : "certificate-image"}
      src={certificate.image}
      alt={certificate.imageAlt}
      loading={large ? "eager" : "lazy"}
      onError={onUnavailable}
    />
  );
}

export default function Education() {
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [unavailableImages, setUnavailableImages] = useState({});
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeCertificate && !dialog.open) {
      dialog.showModal();
    } else if (!activeCertificate && dialog.open) {
      dialog.close();
    }
  }, [activeCertificate]);

  const markImageUnavailable = (image) => {
    setUnavailableImages((current) => ({ ...current, [image]: true }));
  };

  return (
    <section className="section education-section" id="education">
      <div className="container">
        <SectionHeading eyebrow="BACKGROUND" title="Education & Certifications" />

        <div className="education-block">
          <h3 className="education-subheading">Education</h3>
          <div className="education-grid">
            {education.map((item, index) => (
              <motion.article
                className="education-card"
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <span className="education-icon">
                  <GraduationCap size={19} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="education-copy">
                  <h4>{item.title}</h4>
                  <p className="education-institution">
                    <Building2 size={14} aria-hidden="true" />
                    <span>{item.institution}</span>
                  </p>
                  <ul className="education-details">
                    {item.details.map((detail) => (
                      <li key={detail.label}>
                        <CalendarDays size={13} aria-hidden="true" />
                        <span className="education-detail-label">{detail.label}</span>
                        <span>{detail.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="education-block certification-block">
          <h3 className="education-subheading">Certifications &amp; Achievements</h3>
          <div className="certificate-gallery">
            {certifications.map((cert, index) => (
              <motion.article
                className="cert-card"
                key={cert.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <button
                  type="button"
                  className="certificate-image-button"
                  onClick={() => setActiveCertificate(cert)}
                  aria-label={`View certificate image: ${cert.title}`}
                >
                  <span className="certificate-image-frame">
                    <CertificateImage
                      certificate={cert}
                      unavailable={Boolean(unavailableImages[cert.image])}
                      onUnavailable={() => markImageUnavailable(cert.image)}
                    />
                  </span>
                </button>
                <div className="cert-copy">
                  <h4>{cert.title}</h4>
                  <p className="cert-issuer">
                    <Award size={14} aria-hidden="true" />
                    <span><strong>{cert.issuerLabel}:</strong> {cert.issuer}</span>
                  </p>
                  <ul className="certificate-details">
                    {cert.details.map((detail) => (
                      <li key={detail.label}>
                        <CalendarDays size={13} aria-hidden="true" />
                        <span><strong>{detail.label}:</strong> {detail.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {cert.openInNewTab ? (
                  <a
                    className="certificate-view-button"
                    href={cert.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${cert.title} certificate in a new tab`}
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                    View Certificate
                  </a>
                ) : (
                  <button
                    type="button"
                    className="certificate-view-button"
                    onClick={() => setActiveCertificate(cert)}
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                    View Certificate
                  </button>
                )}
              </motion.article>
            ))}
          </div>
        </div>

        <dialog
          className="certificate-modal"
          ref={dialogRef}
          aria-label={activeCertificate ? `Certificate: ${activeCertificate.title}` : "Certificate image"}
          onClose={() => setActiveCertificate(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          {activeCertificate && (
            <div className="certificate-modal-content">
              <div className="certificate-modal-header">
                <div>
                  <span>Certificate</span>
                  <h2>{activeCertificate.title}</h2>
                </div>
                <button
                  type="button"
                  className="certificate-modal-close"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close certificate"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="certificate-modal-frame">
                <CertificateImage
                  certificate={activeCertificate}
                  unavailable={Boolean(unavailableImages[activeCertificate.image])}
                  large
                  onUnavailable={() => markImageUnavailable(activeCertificate.image)}
                />
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
