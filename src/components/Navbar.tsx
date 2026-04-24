import { Sparkles, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar-container">
      <div className="container">
        <div className="navbar glass-panel">
          <div className="logo-container">
            <Sparkles className="logo-icon" size={24} />
            <span className="logo-text text-gradient">DD AI Systems</span>
          </div>
          
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
            <a href="#how">How It Works</a>
            <a href="#demo">Demo</a>
          </div>

          <div className="nav-actions">
            <button className="btn-primary neon-border">
              <span>Get Started</span>
            </button>
            <button className="mobile-menu-btn">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
