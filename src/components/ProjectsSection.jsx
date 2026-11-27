import {
  Compass,
  Dumbbell,
  FolderOpen,
  HeartPulse,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { projects } from "../data/projects.js";
import SectionHeading from "./SectionHeading.jsx";
import ProjectActions from "./ProjectActions.jsx";

const previewIcons = {
  gym: Dumbbell,
  healthcare: HeartPulse,
  support: MessageCircle,
  "other-side": Compass,
};

function ProjectsSection() {
  return (
    <section className="section-wrap content-section" id="projects">
      <SectionHeading
        description="A selection of practical builds and concepts, with technologies and links shown only when confirmed."
        eyebrow="03 — SELECTED WORK"
        highlight="Built with curiosity."
        title="Featured projects."
      />
      <div className="projects-grid">
        {projects.map((project) => {
          const PreviewIcon = previewIcons[project.preview] || FolderOpen;

          return (
            <article className={`project-card project-card--${project.accent}`} key={project.slug}>
              {project.image ? (
                <img
                  alt={project.imageAlt || `${project.title} project preview`}
                  className="project-preview-image"
                  decoding="async"
                  loading="lazy"
                  src={project.image}
                />
              ) : (
                <div aria-hidden="true" className={`project-preview project-preview--${project.accent}`}>
                  <div className="project-preview-grid" />
                  <span className="project-preview-label">PROJECT {project.number}</span>
                  <span className="project-preview-icon">
                    <PreviewIcon size={28} strokeWidth={1.6} />
                  </span>
                  <span className="project-preview-title">{project.title}</span>
                  <span className="project-preview-caption">
                    {project.preview === "healthcare"
                      ? "SCREENING WORKFLOW CONCEPT"
                      : project.preview === "support"
                        ? "CUSTOMER SUPPORT WORKFLOW"
                        : project.preview === "gym"
                          ? "MEMBERSHIP MANAGEMENT"
                          : "PROJECT DETAILS COMING SOON"}
                  </span>
                  <Sparkles className="project-preview-sparkle" size={15} />
                </div>
              )}
              <div className="project-card-heading">
                <div className="project-card-meta">
                  <span className="project-number">PROJECT {project.number}</span>
                  {project.featured && <span className="project-featured">FEATURED</span>}
                </div>
                <span className={`project-type project-type--${project.accent}`}>{project.type}</span>
                <h3 className={`project-title project-title--${project.accent}`}>{project.title}</h3>
              </div>
              <p className="project-description">{project.description}</p>
              <div aria-label={`${project.title} technologies`} className="project-tags">
                {project.technologies.length > 0 ? (
                  project.technologies.map((technology) => <span key={technology}>{technology}</span>)
                ) : (
                  <span className="project-tech-placeholder">Stack details to be confirmed</span>
                )}
              </div>
              {project.disclaimer && (
                <p className="project-disclaimer">{project.disclaimer}</p>
              )}
              <ProjectActions project={project} />
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ProjectsSection;
