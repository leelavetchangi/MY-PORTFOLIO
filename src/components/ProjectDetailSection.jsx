function ProjectDetailSection({ eyebrow, icon: Icon, title, children, className = "" }) {
  return (
    <section className={`project-detail-panel ${className}`.trim()}>
      <div className="project-detail-panel-heading">
        <span className="project-detail-section-icon">
          <Icon aria-hidden="true" size={17} />
        </span>
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

export default ProjectDetailSection;
