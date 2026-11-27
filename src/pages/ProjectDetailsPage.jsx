import { useEffect } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Code2,
  Crosshair,
  Lightbulb,
  ShieldAlert,
  Workflow,
} from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import ProjectActions from "../components/ProjectActions.jsx";
import ProjectDetailSection from "../components/ProjectDetailSection.jsx";
import ProjectScreenshotGallery from "../components/ProjectScreenshotGallery.jsx";
import { projects } from "../data/projects.js";

function ProjectDetailsPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug || item.aliases?.includes(slug));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <Navigate replace to="/" />;

  return (
    <main className="project-detail-page section-wrap" id="main-content" tabIndex={-1}>
      <Link className="project-back-link" to="/#projects">
        <ArrowLeft aria-hidden="true" size={16} /> Back to projects
      </Link>

      <section className={`project-detail-banner project-detail-banner--${project.accent}`}>
        {project.bannerImage ? (
          <img alt={`${project.title} project banner`} src={project.bannerImage} />
        ) : (
          <div
            aria-label={`${project.title} banner image placeholder`}
            className="project-banner-placeholder"
            role="img"
          >
            <span className="project-banner-number">{project.number}</span>
            <Code2 aria-hidden="true" size={45} strokeWidth={1.4} />
            <span>Replace this banner placeholder with your project image</span>
          </div>
        )}
      </section>

      <header className="project-detail-heading">
        <div>
          <div className="project-card-meta">
            <span className="project-number">PROJECT {project.number}</span>
            {project.featured && <span className="project-featured">FEATURED</span>}
          </div>
          <span className={`project-type project-type--${project.accent}`}>{project.type}</span>
          <h1 className={`project-title project-title--${project.accent}`}>{project.title}</h1>
        </div>
        <div className="project-overview">
          <span className="eyebrow">PROJECT OVERVIEW</span>
          <p>{project.description}</p>
        </div>
      </header>

      <div className="project-detail-grid">
        <ProjectDetailSection eyebrow="THE PROBLEM" icon={Crosshair} title="Problem statement">
          <p className="project-detail-copy">
            {project.problemStatement || "Add the project-specific problem statement in src/data/projects.js."}
          </p>
        </ProjectDetailSection>

        <ProjectDetailSection eyebrow="THE INTENT" icon={Lightbulb} title="Project objective">
          <p className="project-detail-copy">
            {project.objective || "Add the project's objective in src/data/projects.js."}
          </p>
        </ProjectDetailSection>

        <ProjectDetailSection eyebrow="PROJECT SCOPE" icon={CheckCircle2} title="Features">
          {project.features.length > 0 ? (
            <ul className="project-feature-list">
              {project.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 aria-hidden="true" size={17} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="project-detail-note">
              Add confirmed project features in <code>src/data/projects.js</code>.
            </p>
          )}
          {project.disclaimer && <p className="project-disclaimer">{project.disclaimer}</p>}
        </ProjectDetailSection>

        <ProjectDetailSection eyebrow="IMPLEMENTED STACK" icon={Code2} title="Technologies used">
          {project.technologies.length > 0 ? (
            <div className="project-tags project-detail-tags">
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          ) : (
            <p className="project-detail-note">
              {project.technologyNote || "Add only technologies confirmed in the actual implementation."}
            </p>
          )}
        </ProjectDetailSection>

        <ProjectDetailSection
          className="project-detail-workflow"
          eyebrow="HOW IT FLOWS"
          icon={Workflow}
          title="Workflow"
        >
          {project.workflow.length > 0 ? (
            <ol className="project-workflow-list">
              {project.workflow.map((step, index) => (
                <li key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="project-detail-note">
              Add the actual workflow steps in <code>src/data/projects.js</code>.
            </p>
          )}
        </ProjectDetailSection>
      </div>

      <ProjectScreenshotGallery projectTitle={project.title} screenshots={project.screenshots} />

      <div className="project-detail-grid project-detail-grid--reflection">
        <ProjectDetailSection eyebrow="REAL-WORLD LEARNING" icon={ShieldAlert} title="Challenges faced">
          <p className="project-detail-copy">
            {project.challengesFaced || "Add the actual challenges you faced while building this project."}
          </p>
        </ProjectDetailSection>
        <ProjectDetailSection eyebrow="TAKEAWAYS" icon={BookOpen} title="What I learned">
          <p className="project-detail-copy">
            {project.whatILearned || "Add the specific lessons you learned from this project."}
          </p>
        </ProjectDetailSection>
      </div>

      <footer aria-label="Project actions" className="project-detail-links">
        <div className="project-detail-link-copy">
          <span className="eyebrow">EXPLORE THE PROJECT</span>
          <h2>Want to see more?</h2>
        </div>
        <ProjectActions project={project} showDetails={false} />
        <Link className="button button--outline project-back-button" to="/#projects">
          <ArrowLeft aria-hidden="true" size={15} /> Back to Projects
        </Link>
      </footer>
    </main>
  );
}

export default ProjectDetailsPage;
