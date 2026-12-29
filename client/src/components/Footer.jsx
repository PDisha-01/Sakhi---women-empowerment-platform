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
          <div className="footer-logo">S</div>
          <div>
            <h3>Sakhi</h3>
            <p>Empower. Connect. Protect.</p>
          </div>
        </div>

        <div className="footer-description">
          <p>
            A unified digital platform designed to support women&apos;s safety,
            career opportunities, mentorship, and entrepreneurship.
          </p>
        </div>

        <div className="footer-links">
          <a href="#safety" onClick={(e) => handleNav(e, "safety")}>
            Safety
          </a>
          <a href="#contacts" onClick={(e) => handleNav(e, "contacts")}>
            Contacts
          </a>
          <a href="#career" onClick={(e) => handleNav(e, "career")}>
            Career &amp; Mentorship
          </a>
          <a href="#entrepreneurship" onClick={(e) => handleNav(e, "entrepreneurship")}>
            Entrepreneurship
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Sakhi. All rights reserved.</span>
        <span>Built for women&apos;s empowerment.</span>
      </div>
    </footer>
  );
}

export default Footer;
