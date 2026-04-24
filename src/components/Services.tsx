import { motion } from 'framer-motion';
import { Mic, Workflow, LineChart } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <Mic size={32} />,
      title: "Intelligent Voice Agents",
      bullets: [
        "Answer calls instantly",
        "Handle customer questions",
        "Book appointments",
        "Transfer urgent calls"
      ]
    },
    {
      icon: <Workflow size={32} />,
      title: "Business Process Automation",
      bullets: [
        "CRM updates",
        "SMS reminders",
        "Lead follow-up",
        "Invoice automation"
      ]
    },
    {
      icon: <LineChart size={32} />,
      title: "Business Intelligence",
      bullets: [
        "Track leads",
        "Customer analytics",
        "Performance reports",
        "Revenue insights"
      ]
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">Our AI Solutions</h2>
          <p className="section-subtitle">Premium automation built for scale.</p>
        </div>

        <div className="services-grid three-cols">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="service-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <ul className="service-bullets">
                {service.bullets.map((bullet, idx) => (
                  <li key={idx}><span>•</span> {bullet}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
