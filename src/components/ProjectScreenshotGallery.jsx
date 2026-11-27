import { Image as ImageIcon } from "lucide-react";

function ProjectScreenshotGallery({ projectTitle, screenshots }) {
  return (
    <section aria-labelledby="project-gallery-title" className="project-gallery">
      <div className="project-gallery-heading">
        <span className="eyebrow">VISUALS</span>
        <h2 id="project-gallery-title">Screenshots gallery</h2>
        <p>Replace these placeholders with real project screenshots in the project data.</p>
      </div>
      <div className="project-gallery-grid">
        {screenshots.map((screenshot, index) => (
          <figure className="project-gallery-item" key={`${projectTitle}-${index}`}>
            <div className="project-gallery-media">
              {screenshot.src ? (
                <img
                  alt={screenshot.alt || `${projectTitle} screenshot ${index + 1}`}
                  decoding="async"
                  loading="lazy"
                  src={screenshot.src}
                />
              ) : (
                <div
                  aria-label={screenshot.alt || `${projectTitle} screenshot placeholder`}
                  className="project-screenshot-placeholder"
                  role="img"
                >
                  <span className="screenshot-placeholder-number">0{index + 1}</span>
                  <ImageIcon aria-hidden="true" size={28} />
                  <span>ADD SCREENSHOT</span>
                </div>
              )}
            </div>
            <figcaption>{screenshot.caption || `Screenshot 0${index + 1}`}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default ProjectScreenshotGallery;
