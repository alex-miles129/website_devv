import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3 className="footer-logo text-gradient">DD AI Systems</h3>
          <p className="footer-desc">Building the intelligent foundations of tomorrow.</p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h4>Quick Links</h4>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="link-group">
            <h4>Legal</h4>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms</a>
          </div>
          <div className="link-group">
            <h4>Connect</h4>
            <a href="mailto:contact@ddaisystems.com">Email</a>
            <a href="https://wa.me/something">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} DD AI Systems. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
