import { useEffect, useRef, useState } from "react";
import { Check, Clipboard, Copy, GitBranch, X } from "lucide-react";

function ProjectCloneModal({ project, onClose }) {
  const [copyMessage, setCopyMessage] = useState("");
  const closeButtonRef = useRef(null);
  const cloneCommand = project.githubUrl ? `git clone ${project.githubUrl}` : "";

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  async function copyCloneCommand() {
    try {
      await navigator.clipboard.writeText(cloneCommand);
      setCopyMessage("Clone command copied to clipboard.");
    } catch (error) {
      console.error("Could not copy the clone command to the clipboard.", error);
      setCopyMessage("Copy failed. Select and copy the command manually.");
    }
  }

  return (
    <div
      className="clone-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="clone-modal-title"
        aria-modal="true"
        className="clone-modal"
        role="dialog"
      >
        <div className="clone-modal-top">
          <span className="clone-modal-icon"><GitBranch aria-hidden="true" size={18} /></span>
          <button
            aria-label="Close clone dialog"
            className="icon-button clone-modal-close"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            <X size={17} />
          </button>
        </div>
        <span className="eyebrow">CLONE PROJECT</span>
        <h2 id="clone-modal-title">{project.title}</h2>
        {cloneCommand ? (
          <>
            <p>Run this command in your terminal to clone the repository.</p>
            <pre className="clone-command"><code>{cloneCommand}</code></pre>
            <button className="button button--primary clone-copy-button" onClick={copyCloneCommand} type="button">
              {copyMessage.startsWith("Clone command copied")
                ? <Check aria-hidden="true" size={16} />
                : <Copy aria-hidden="true" size={16} />}
              Copy Clone Command
            </button>
            {copyMessage && <p aria-live="polite" className="clone-copy-message">{copyMessage}</p>}
          </>
        ) : (
          <div className="clone-repository-note">
            <Clipboard aria-hidden="true" size={18} />
            <p>
              No repository URL has been added for this project yet. Set its
              actual <code>githubUrl</code> in <code>src/data/projects.js</code>{" "}
              to enable the clone command.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default ProjectCloneModal;
