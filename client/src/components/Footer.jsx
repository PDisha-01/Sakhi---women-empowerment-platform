import SakhiLogo from "./SakhiLogo";
import "./Footer.css";

function Footer({ onNavigate }) {
  function handleNav(event, target) {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(target);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <footer className="sakhi-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <SakhiLogo size={42} variant="light" />
          <div>
            <h3>Sakhi · सखी</h3>
            <p>Your Trusted Companion</p>
          </div>
        </div>

        <div className="footer-description">
          <p>
            Built so every woman has safety, legal awareness, financial
            independence, and sisterhood in one calm, reliable space.
          </p>
        </div>

        <div className="footer-links">
          <a href="#safety" onClick={(e) => handleNav(e, "safety")}>
            Safety &amp; SOS
          </a>
          <a href="#rights" onClick={(e) => handleNav(e, "rights")}>
            Know Your Rights
          </a>
          <a href="#career" onClick={(e) => handleNav(e, "career")}>
            Career &amp; Mentors
          </a>
          <a href="#entrepreneurship" onClick={(e) => handleNav(e, "entrepreneurship")}>
            Entrepreneurship
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Sakhi (सखी). All rights reserved.</span>
        <span>Emergency: 112 · Women Helpline: 181 · Cyber Crime: 1930</span>
      </div>
    </footer>
  );
}

export default Footer;
