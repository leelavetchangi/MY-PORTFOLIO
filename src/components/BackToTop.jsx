import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLocation } from "react-router-dom";

function BackToTop() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 560);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <a
      aria-label="Back to top"
      className={`back-to-top${visible ? " back-to-top--visible" : ""}`}
      href={pathname === "/" ? "#home" : "/#home"}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={18} />
    </a>
  );
}

export default BackToTop;
