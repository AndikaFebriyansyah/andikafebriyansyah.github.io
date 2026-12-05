import { certifications } from "../data/skills";
import Reveal from "./Reveal";

export default function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <>
      <Reveal as="h3" className="skills-group">
        Certifications
      </Reveal>
      <div className="cert-grid">
        {certifications.map((cert) => (
          <Reveal as="article" key={cert.title} className="cert-card">
            <h4 className="cert-title">{cert.title}</h4>
            <p className="cert-meta">
              {cert.issuer} — {cert.year}
            </p>
            <a className="cert-link" href={cert.url} target="_blank" rel="noopener noreferrer">
              View certificate
            </a>
          </Reveal>
        ))}
      </div>
    </>
  );
}