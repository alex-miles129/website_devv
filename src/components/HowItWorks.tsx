import { motion } from 'framer-motion';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    { number: "01", title: "We understand your business", desc: "Analysis and strategy blueprint" },
    { number: "02", title: "We build your AI system", desc: "Custom agent and automation setup" },
    { number: "03", title: "We automate your workflows", desc: "Integration with your tools" },
    { number: "04", title: "You scale faster", desc: "24/7 continuous operations" }
  ];

  return (
    <section id="how-it-works" className="how-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">How It Works</h2>
        </div>

        <div className="how-grid">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="how-card"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <div className="how-number">{step.number}</div>
              <h3 className="how-title">{step.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
