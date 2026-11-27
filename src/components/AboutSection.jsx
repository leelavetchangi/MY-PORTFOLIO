import {
  ArrowRight,
  BookOpen,
  Code2,
  Languages,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import { profile } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

function AboutSection() {
  return (
    <section className="section-wrap content-section" id="about">
      <SectionHeading
        description="A little about who I am, what I’m learning, and the kind of developer I hope to become."
        eyebrow="01 — ABOUT"
        highlight="Curious by nature."
        title="Building one step at a time."
      />
      <div className="about-layout about-layout--profile">
        <aside aria-label="Profile details" className="about-profile-card">
          <div className="about-profile-top">
            <span>PROFILE CARD</span>
            <Sparkles aria-hidden="true" size={17} />
          </div>
          <img
            alt="Portrait of Vetchangi Sai Leela"
            className="about-avatar"
            decoding="async"
            loading="lazy"
            src={profile.photo}
          />
          <h3>{profile.name}</h3>
          <p className="about-profile-role">Aspiring {profile.role}</p>
          <div className="about-profile-location">
            <MapPin aria-hidden="true" size={15} />
            {profile.location}
          </div>
          <div className="about-fellowship-card">
            <span className="about-fellowship-icon">
              <BookOpen aria-hidden="true" size={17} />
            </span>
            <span>
              <small>FELLOWSHIP</small>
              <b>{profile.fellowship} {profile.batch}</b>
              <span>Trainee</span>
            </span>
          </div>
          <div className="about-languages">
            <div className="about-subheading">
              <Languages aria-hidden="true" size={15} />
              <span>Languages</span>
            </div>
            <div className="about-language-list">
              {profile.languages.map((language) => (
                <span key={language}>{language}</span>
              ))}
            </div>
          </div>
        </aside>

        <div className="about-story">
          <div className="about-copy">
            <p className="about-lead">
              I&apos;m an aspiring Full Stack Developer and an Aarohan AI
              Fellowship 2026 trainee based in{" "}
              <span className="text-violet">Visakhapatnam</span>.
            </p>
            <p>
              I have knowledge of HTML, CSS, JavaScript, and React, and I&apos;m
              continuously learning backend development with Node.js, Express.js,
              and MongoDB.
            </p>
            <p>
              I enjoy building practical projects, exploring new technologies,
              and improving my problem-solving through coding practice. I&apos;m
              a quick learner, a dedicated team player, and passionate about
              user-friendly web applications.
            </p>
          </div>

          <article className="learning-journey-card">
            <div className="learning-journey-heading">
              <span className="learning-journey-icon"><Code2 aria-hidden="true" size={18} /></span>
              <div>
                <span className="card-kicker">MY LEARNING JOURNEY</span>
                <h3>Growing from frontend to full stack</h3>
              </div>
            </div>
            <div className="learning-steps">
              <div className="learning-step">
                <span className="learning-step-marker learning-step-marker--done" />
                <span>HTML, CSS &amp; JavaScript</span>
                <small>Knowledge</small>
              </div>
              <ArrowRight aria-hidden="true" className="learning-step-arrow" size={15} />
              <div className="learning-step">
                <span className="learning-step-marker learning-step-marker--active" />
                <span>React</span>
                <small>Building with it</small>
              </div>
              <ArrowRight aria-hidden="true" className="learning-step-arrow" size={15} />
              <div className="learning-step">
                <span className="learning-step-marker learning-step-marker--next" />
                <span>Node, Express &amp; MongoDB</span>
                <small>Currently learning</small>
              </div>
            </div>
          </article>

          <article className="about-goal-card">
            <span className="about-goal-icon"><Target aria-hidden="true" size={18} /></span>
            <div>
              <h3>Where I&apos;m headed</h3>
              <p>
                To grow as a Full Stack Developer, contribute to real-world
                projects, and build a meaningful career in technology.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
