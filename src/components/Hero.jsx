import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from "lucide-react";
import { profile } from "../data/portfolio.js";

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((currentIndex) => (currentIndex + 1) % profile.animatedRoles.length);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section aria-labelledby="hero-title" className="hero hero--profile section-wrap" id="home">
      <div aria-hidden="true" className="hero-background">
        <div className="hero-background-glow hero-background-glow--violet" />
        <div className="hero-background-glow hero-background-glow--cyan" />
      </div>
      <div className="hero-copy">
        <div className="availability-pill availability-pill--open">
          <span className="availability-dot" />
          <span>{profile.availability}</span>
        </div>
        <p className="hero-intro">Hello, I&apos;m</p>
        <h1 id="hero-title">
          Vetchangi
          <br />
          <span className="gradient-text">Sai Leela</span>
        </h1>
        <p className="hero-role">
          <span>{profile.role}</span>
          <span aria-hidden="true" className="role-divider">/</span>
          <span className="hero-stack">{profile.focus}</span>
        </p>
        <p aria-live="polite" className="hero-animated-role">
          <span className="muted-text">I create as a </span>
          <span className="hero-role-word" key={profile.animatedRoles[roleIndex]}>
            {profile.animatedRoles[roleIndex]}
          </span>
        </p>
        <p className="hero-description">
          Building thoughtful, responsive web applications with the MERN stack
          — from polished interfaces to the functionality behind them.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">
            Explore My Projects <ArrowUpRight aria-hidden="true" size={17} />
          </a>
          <a
            className="button button--outline"
            download="Leela-Resume.pdf"
            href={profile.resumeHref}
          >
            Download Resume <ArrowDownToLine aria-hidden="true" size={16} />
          </a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a
            className="hero-social-link"
            href={profile.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Github aria-hidden="true" size={17} />
            GitHub
            <ArrowUpRight aria-hidden="true" className="social-external" size={13} />
          </a>
          <a
            className="hero-social-link"
            href={profile.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Linkedin aria-hidden="true" size={17} />
            LinkedIn
            <ArrowUpRight aria-hidden="true" className="social-external" size={13} />
          </a>
        </div>
        <div className="hero-details">
          <span className="hero-detail">
            <Sparkles aria-hidden="true" size={15} />
            <span>{profile.fellowship} <b>{profile.batch}</b></span>
          </span>
          <span className="hero-detail">
            <MapPin aria-hidden="true" size={15} />
            <span>{profile.location}</span>
          </span>
        </div>
      </div>

      <div className="hero-art">
        <div aria-hidden="true" className="hero-orbit hero-orbit--one" />
        <div aria-hidden="true" className="hero-orbit hero-orbit--two" />
        <div aria-hidden="true" className="hero-visual-glow" />
        <div className="portrait-stage">
          <div className="portrait-frame">
            <img
              alt="Professional portrait of Vetchangi Sai Leela"
              className="portrait-image"
              decoding="async"
              src={profile.photo}
            />
          </div>
          <span aria-hidden="true" className="portrait-corner portrait-corner--top" />
          <span aria-hidden="true" className="portrait-corner portrait-corner--bottom" />
        </div>
        <span className="tech-badge tech-badge--mongo">
          <Database aria-hidden="true" size={14} /> MongoDB
        </span>
        <span className="tech-badge tech-badge--react">
          <Braces aria-hidden="true" size={14} /> React
        </span>
        <span className="tech-badge tech-badge--node">
          <Code2 aria-hidden="true" size={14} /> Node.js
        </span>
        <div className="fellowship-card">
          <span className="fellowship-icon"><Sparkles aria-hidden="true" size={16} /></span>
          <span>
            <b>{profile.fellowship}</b>
            <small>Batch {profile.batch}</small>
          </span>
          <span className="fellowship-check">✦</span>
        </div>
        <span aria-hidden="true" className="hero-visual-caption">
          <span className="visual-caption-line" />
          building with purpose
        </span>
      </div>

      <a aria-label="Scroll to About section" className="hero-scroll-indicator" href="#about">
        <span className="scroll-mouse"><span /></span>
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown aria-hidden="true" size={13} />
      </a>
    </section>
  );
}

export default Hero;
