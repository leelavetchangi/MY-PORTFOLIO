function SectionHeading({ eyebrow, title, highlight, description, align = "left" }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>
        {title} {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default SectionHeading;
