import { ShieldCheck, Headset, Zap, Puzzle, TrendingUp } from 'lucide-react';
import './WhyUs.css';

const WhyUs = () => {
  const trustElements = [
    { icon: <ShieldCheck size={20} />, text: "Highly Secure" },
    { icon: <Headset size={20} />, text: "24/7 Support" },
    { icon: <Zap size={20} />, text: "Fast Setup" },
    { icon: <Puzzle size={20} />, text: "Custom Integrations" },
    { icon: <TrendingUp size={20} />, text: "Scalable Systems" }
  ];

  return (
    <section id="why-us" className="whyus-section">
      <div className="container">
        <div className="whyus-content glass-panel">
          <div className="whyus-text">
            <h2 className="section-title text-gradient">Why DD AI Systems</h2>
            <p className="whyus-description">
              We combine advanced AI voice technology with workflow automation to help businesses respond faster, reduce workload, and grow efficiently.
            </p>
            
            <div className="trust-elements">
              {trustElements.map((item, index) => (
                <div key={index} className="trust-item">
                  <span className="trust-icon">{item.icon}</span>
                  <span className="trust-text">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
