import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import './FinalCTA.css';

const FinalCTA = () => {
  return (
    <section id="cta" className="cta-section">
      <div className="container">
        <motion.div 
          className="cta-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="cta-glow"></div>
          <h2 className="cta-title">Ready To Automate Your Business?</h2>
          <p className="cta-desc">
            Book a free consultation and discover how AI can work for your business.
          </p>
          <button className="btn-large neon-border glass-panel">
            <span className="btn-inner">
              Schedule Free Consultation <Calendar size={18} />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
