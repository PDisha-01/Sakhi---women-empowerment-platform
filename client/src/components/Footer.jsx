import "./Footer.css";

function Footer() {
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
            A digital platform designed to support women's safety,
            opportunities, connections, and empowerment.
          </p>
        </div>

        <div className="footer-links">
          <a href="#safety">Safety</a>
          <a href="#career">Career</a>
          <a href="#entrepreneurship">Entrepreneurship</a>
          <a href="#mentorship">Mentorship</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Sakhi. All rights reserved.</span>
        <span>Built for women's empowerment.</span>
      </div>
    </footer>
  );
}

export default Footer;