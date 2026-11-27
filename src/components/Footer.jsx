import { ArrowUpRight, Github, Heart, Linkedin } from "lucide-react";
import { useLocation } from "react-router-dom";
import { navigationItems, socialLinks } from "../data/portfolio.js";

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
};

function Footer() {
  const { pathname } = useLocation();
  const sectionHref = (href) => (pathname === "/" ? href : `/${href}`);

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="brand footer-brand" href={sectionHref("#home")}>
          <span className="brand-mark">L</span>
          <span>leela<span className="brand-dot">.</span></span>
        </a>
        <p>Made with intention, a little curiosity, and <Heart aria-label="love" className="footer-heart" size={14} />.</p>
        <nav aria-label="Footer navigation" className="footer-links">
          {navigationItems.map(({ label, href }) => (
            <a href={sectionHref(href)} key={href}>{label}</a>
          ))}
        </nav>
        <div aria-label="Social profiles" className="footer-socials">
          {socialLinks.map(({ href, label }) => {
            const Icon = socialIcons[label];
            return (
              <a
                aria-label={`${label} profile`}
                href={href}
                key={label}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon aria-hidden="true" size={16} />
              </a>
            );
          })}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Vetchangi Sai Leela</span>
        <a href={sectionHref("#home")}>Back to top <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  );
}

export default Footer;
