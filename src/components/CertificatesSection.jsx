import { Award, CalendarDays, ExternalLink } from "lucide-react";
import { certificates } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

function CertificatesSection() {
  return (
    <section className="section-wrap content-section" id="certificates">
      <SectionHeading
        description="Professional courses, workshops, and learning achievements."
        eyebrow="05 — CERTIFICATIONS"
        highlight="Recognition of learning."
        title="Certificates."
      />

      {certificates.length > 0 ? (
        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <article className="certificate-card" key={`${certificate.title}-${certificate.issuer}`}>
              {certificate.image ? (
                <img
                  alt={certificate.imageAlt || `${certificate.title} certificate`}
                  className="certificate-image"
                  decoding="async"
                  loading="lazy"
                  src={certificate.image}
                />
              ) : (
                <div className="certificate-placeholder" aria-hidden="true">
                  <Award size={34} strokeWidth={1.5} />
                  <span>CERTIFICATE</span>
                </div>
              )}

              <div className="certificate-card-content">
                <span className="certificate-issuer">{certificate.issuer}</span>
                <h3>{certificate.title}</h3>
                {certificate.date && (
                  <p className="certificate-date">
                    <CalendarDays aria-hidden="true" size={14} />
                    {certificate.date}
                  </p>
                )}
                {certificate.credentialUrl && (
                  <a
                    className="certificate-link"
                    href={certificate.credentialUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    View credential
                    <ExternalLink aria-hidden="true" size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="certificates-empty">
          <span className="certificates-empty-icon">
            <Award aria-hidden="true" size={24} />
          </span>
          <div>
            <h3>Certificates coming soon</h3>
            <p>Add certificate images and details to <code>certificates</code> in <code>src/data/portfolio.js</code>.</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default CertificatesSection;
