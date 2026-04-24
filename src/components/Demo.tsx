import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import './Demo.css';

const Demo = () => {
  return (
    <section id="demo" className="demo-section">
      <div className="container">
        <div className="demo-content">
          <div className="demo-text">
            <h2 className="section-title text-gradient">See AI In Action</h2>
            <p className="section-subtitle">Experience how our AI can answer your customers in real-time.</p>
            <button className="btn-large neon-border glass-panel">
              <span className="btn-inner">
                Try Demo <PlayCircle size={18} />
              </span>
            </button>
          </div>
          
          <motion.div 
            className="demo-visual glass-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="demo-mockup">
              <div className="mockup-header">
                <span className="dot bg-red"></span>
                <span className="dot bg-yellow"></span>
                <span className="dot bg-green"></span>
              </div>
              <div className="mockup-body">
                <div className="waveform">
                  {[...Array(15)].map((_, i) => (
                    <motion.div 
                      key={i} 
                      className="wave-bar"
                      animate={{ height: ["20%", "80%", "20%"] }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity, 
                        delay: i * 0.1,
                        ease: "easeInOut" 
                      }}
                    />
                  ))}
                </div>
                <div className="demo-labels">
                  <span>AI Voice Demo</span>
                  <span>Workflow Sync</span>
                  <span>Booking Process</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Demo;
