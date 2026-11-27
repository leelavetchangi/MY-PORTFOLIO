import { BrainCircuit, Code2, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { codingPractice, education, fellowship } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

function JourneySection() {
  return (
    <section className="section-wrap content-section" id="journey">
      <SectionHeading
        description="A snapshot of my coding practice, education, and fellowship."
        eyebrow="04 — MY JOURNEY"
        highlight="Learning by doing."
        title="Growing one step at a time."
      />
      <div className="journey-content">
        <article className="coding-practice-card">
          <div className="coding-practice-top">
            <span className="coding-practice-icon">
              <Code2 aria-hidden="true" size={21} />
            </span>
            <span className="coding-practice-status">
              <span aria-hidden="true" />
              Ongoing practice
            </span>
          </div>
          <span className="eyebrow">{codingPractice.platform}</span>
          <div
            aria-label={`${codingPractice.problemsSolved} problems solved`}
            className="coding-practice-stat"
          >
            <strong>{codingPractice.problemsSolved}</strong>
            <span>problems solved</span>
          </div>
          <p>{codingPractice.description}</p>
          <div aria-hidden="true" className="coding-practice-decoration">
            <span>{"{ }"}</span>
            <span>{"</>"}</span>
            <span>{"( )"}</span>
          </div>
        </article>

        <div className="journey-timeline-wrap">
          <h3 className="journey-timeline-title">
            <Sparkles aria-hidden="true" size={17} />
            Education &amp; fellowship
          </h3>
          <ol aria-label="Education and fellowship timeline" className="journey-timeline">
            <li className="journey-timeline-item journey-timeline-item--education">
              <span aria-hidden="true" className="journey-timeline-marker">
                <GraduationCap size={18} />
              </span>
              <article className="journey-timeline-card">
                <span className="journey-timeline-label">EDUCATION</span>
                <h4>{education.level}</h4>
                <p className="journey-timeline-institution">{education.institution}</p>
                <span className="journey-location">
                  <MapPin aria-hidden="true" size={14} />
                  {education.location}
                </span>
                <p className="journey-editable-details">
                  {education.academicDetails ||
                    "Academic details can be added in src/data/portfolio.js."}
                </p>
              </article>
            </li>
            <li className="journey-timeline-item journey-timeline-item--fellowship">
              <span aria-hidden="true" className="journey-timeline-marker">
                <BrainCircuit size={18} />
              </span>
              <article className="journey-timeline-card">
                <span className="journey-timeline-label">FELLOWSHIP</span>
                <h4>{fellowship.name}</h4>
                <div className="journey-fellowship-meta">
                  <span>Batch {fellowship.batch}</span>
                  <span className="journey-location">
                    <MapPin aria-hidden="true" size={14} />
                    {fellowship.location}
                  </span>
                </div>
              </article>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default JourneySection;
