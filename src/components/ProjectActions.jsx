import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, GitBranch, Github } from "lucide-react";
import ProjectCloneModal from "./ProjectCloneModal.jsx";

function ProjectActions({ project, showDetails = true }) {
  const [cloneOpen, setCloneOpen] = useState(false);

  return (
    <>
      <div className="project-actions">
        <div className="project-actions-primary">
          {showDetails && (
            <Link className="project-action project-action--details" to={`/projects/${project.slug}`}>
              View Details <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          )}
          {project.liveDemoUrl ? (
            <a
              className="project-action"
              href={project.liveDemoUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Live Demo <ExternalLink aria-hidden="true" size={14} />
            </a>
          ) : (
            <button
              className="project-action project-action--disabled"
              disabled
              title="Add a confirmed deployed URL in src/data/projects.js."
              type="button"
            >
              Live Demo <ExternalLink aria-hidden="true" size={14} />
            </button>
          )}
        </div>
        <div className="project-actions-secondary">
          {project.githubUrl ? (
            <a
              className="project-action"
              href={project.githubUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub <Github aria-hidden="true" size={14} />
            </a>
          ) : (
            <button
              className="project-action project-action--disabled"
              disabled
              title="Add the actual repository URL in src/data/projects.js."
              type="button"
            >
              GitHub <Github aria-hidden="true" size={14} />
            </button>
          )}
          <button className="project-action" onClick={() => setCloneOpen(true)} type="button">
            Clone <GitBranch aria-hidden="true" size={14} />
          </button>
        </div>
      </div>
      {cloneOpen && (
        <ProjectCloneModal onClose={() => setCloneOpen(false)} project={project} />
      )}
    </>
  );
}

export default ProjectActions;
