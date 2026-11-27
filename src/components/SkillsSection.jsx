import { Braces, Code2, Database, Server, Sparkles, Wrench } from "lucide-react";
import { skillGroups } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

const categoryIcons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
  "ai-ml": Sparkles,
};

function SkillsSection() {
  return (
    <section className="section-wrap content-section" id="skills">
      <SectionHeading
        description="A growing toolkit—skills I’ve learned, tools I use, and technologies I’m currently exploring."
        eyebrow="02 — TOOLKIT"
        highlight="Skills in progress."
        title="My tech stack."
      />
      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = categoryIcons[group.category] || Braces;

          return (
            <article className={`skill-card skill-card--${group.color}`} key={group.category}>
              <div className="skill-card-heading">
                <span className={`skill-icon skill-icon--${group.color}`}>
                  <Icon aria-hidden="true" size={20} />
                </span>
                <h3>{group.title}</h3>
              </div>
              <p className="skill-description">{group.description}</p>
              <div className="skill-tags" aria-label={`${group.title} technologies`}>
                {group.skills.length > 0 ? group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                )) : (
                  <p className="skill-empty">
                    No AI/ML technologies added yet. Add only items you&apos;ve studied or practiced in{" "}
                    <code>src/data/portfolio.js</code>.
                  </p>
                )}
              </div>
              <div className="skill-card-footer">
                <span className="skill-status-dot" />
                <span>{group.status}</span>
              </div>
            </article>
          );
        })}
      </div>
      <p className="skills-note">
        <Braces aria-hidden="true" size={15} />
        Skills are shown as learning areas—not proficiency scores.
      </p>
    </section>
  );
}

export default SkillsSection;
