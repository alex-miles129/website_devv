import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">Trusted By Growing Businesses</h2>
        </div>

        <div className="testimonials-grid">
          <motion.div 
            className="testimonial-card glass-panel"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Quote size={40} className="quote-icon" />
            <p className="testimonial-text">
              “DD AI Systems helped us automate 70% of our appointment calls. The Intelligent Voice Agents are incredibly lifelike and the integration was seamless.”
            </p>
            <div className="testimonial-author">
              <div className="author-info">
                <h4>Sarah Jenkins</h4>
                <span>Operations Director</span>
              </div>
            </div>
          </motion.div>
          {/* We add one more similar testimonial to balance the design visually */}
           <motion.div 
            className="testimonial-card glass-panel"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Quote size={40} className="quote-icon" />
            <p className="testimonial-text">
              “Business Process Automation transformed our lead follow-up. We respond faster, reduce workload, and grow efficiently without adding headcount.”
            </p>
            <div className="testimonial-author">
              <div className="author-info">
                <h4>David Chen</h4>
                <span>Founder, Elevate Real Estate</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
