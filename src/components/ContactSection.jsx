import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { profile } from "../data/portfolio.js";
import SectionHeading from "./SectionHeading.jsx";

function ContactSection() {
  const [formStatus, setFormStatus] = useState("");
  const EmailCard = profile.contactEmail ? "a" : "div";

  function handleSubmit(event) {
    event.preventDefault();

    if (!profile.contactEmail) {
      setFormStatus(
        "Add your real contact email to contactEmail in src/data/portfolio.js before using the mailto form.",
      );
      return;
    }

    const formData = new FormData(event.currentTarget);
    const subject = formData.get("subject");
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      formData.get("message"),
    ].join("\n");
    const mailto = new URLSearchParams({ subject, body });

    setFormStatus("Opening your email app. Your message is not sent automatically.");
    window.location.href = `mailto:${profile.contactEmail}?${mailto.toString()}`;
  }

  return (
    <section className="section-wrap content-section contact-section" id="contact">
      <div className="contact-card">
        <div className="contact-orb contact-orb--one" />
        <div className="contact-orb contact-orb--two" />
        <div className="contact-content">
          <SectionHeading
            description="Have an idea, an opportunity, or just want to say hello? I’d love to hear from you."
            eyebrow="05 — GET IN TOUCH"
            highlight="let’s connect."
            title="Have something in mind?"
          />

          <div className="contact-layout">
            <div aria-label="Contact links" className="contact-options">
              <a
                className="contact-option-card contact-option-card--github"
                href={profile.github}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="contact-option-icon"><Github aria-hidden="true" size={20} /></span>
                <span className="contact-option-copy">
                  <small>CODE &amp; PROJECTS</small>
                  <strong>GitHub</strong>
                  <span>github.com/leelavetchangi</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="contact-option-arrow" size={17} />
              </a>

              <a
                className="contact-option-card contact-option-card--linkedin"
                href={profile.linkedin}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="contact-option-icon"><Linkedin aria-hidden="true" size={20} /></span>
                <span className="contact-option-copy">
                  <small>PROFESSIONAL PROFILE</small>
                  <strong>LinkedIn</strong>
                  <span>Connect with me</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="contact-option-arrow" size={17} />
              </a>

              <EmailCard
                className="contact-option-card contact-option-card--email"
                href={profile.contactEmail ? `mailto:${profile.contactEmail}` : undefined}
              >
                <span className="contact-option-icon"><Mail aria-hidden="true" size={20} /></span>
                <span className="contact-option-copy">
                  <small>EMAIL</small>
                  <strong>{profile.contactEmail || "Email contact"}</strong>
                  <span>
                    {profile.contactEmail
                      ? "Use the address for direct contact"
                      : "Add your public email in src/data/portfolio.js"}
                  </span>
                </span>
              </EmailCard>

              <div className="contact-resume-card">
                <span className="contact-resume-icon"><ArrowDownToLine aria-hidden="true" size={19} /></span>
                <div>
                  <strong>Resume</strong>
                  <p>Download a copy of my resume.</p>
                </div>
                <a
                  aria-label="Download Leela's resume"
                  className="contact-resume-button"
                  download="Leela-Resume.pdf"
                  href={profile.resumeHref}
                >
                  <ArrowDownToLine aria-hidden="true" size={17} />
                </a>
                <small className="contact-resume-hint">
                  Place <code>Leela-Resume.pdf</code> in <code>public/</code> to enable this download.
                </small>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-heading">
                <span className="eyebrow">SEND A NOTE</span>
                <h3>Let&apos;s start a conversation.</h3>
                <p>
                  This form prepares a message in your email app; it does not send or store messages.
                </p>
              </div>

              <div className="contact-form-fields">
                <label>
                  <span>Name</span>
                  <input autoComplete="name" name="name" placeholder="Your name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    autoComplete="email"
                    name="email"
                    placeholder="Your email address"
                    required
                    type="email"
                  />
                </label>
                <label className="contact-field-full">
                  <span>Subject</span>
                  <input name="subject" placeholder="What would you like to discuss?" required />
                </label>
                <label className="contact-field-full">
                  <span>Message</span>
                  <textarea name="message" placeholder="Write your message..." required rows="5" />
                </label>
              </div>

              <div className="contact-form-footer">
                <button className="button button--primary" type="submit">
                  Prepare email <Send aria-hidden="true" size={16} />
                </button>
                <span aria-live="polite" className="contact-form-status">{formStatus}</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
