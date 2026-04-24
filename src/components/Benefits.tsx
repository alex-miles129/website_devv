import { motion } from 'framer-motion';
import { Clock, PhoneCall, TrendingUp, DollarSign } from 'lucide-react';
import './Benefits.css';

const Benefits = () => {
  const benefits = [
    {
      icon: <Clock size={32} />,
      title: "Save Time",
      description: "Reduce manual tasks by 80%"
    },
    {
      icon: <PhoneCall size={32} />,
      title: "Never Miss Calls",
      description: "24/7 AI receptionist"
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Increase Revenue",
      description: "Convert more leads automatically"
    },
    {
      icon: <DollarSign size={32} />,
      title: "Lower Costs",
      description: "Reduce staffing pressure"
    }
  ];

  return (
    <section id="benefits" className="benefits-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">Why Businesses Choose DD AI Systems</h2>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              className="benefit-card glass-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="benefit-icon">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
