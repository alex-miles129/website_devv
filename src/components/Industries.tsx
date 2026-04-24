import { motion } from 'framer-motion';
import { Utensils, Stethoscope, Home, Scissors, Heart, Briefcase, Wrench, Dumbbell } from 'lucide-react';
import './Industries.css';

const Industries = () => {
  const industries = [
    { name: "Restaurants", icon: <Utensils size={24} /> },
    { name: "Dentists", icon: <Stethoscope size={24} /> },
    { name: "Real Estate", icon: <Home size={24} /> },
    { name: "Salons", icon: <Scissors size={24} /> },
    { name: "Med Spas", icon: <Heart size={24} /> },
    { name: "Law Firms", icon: <Briefcase size={24} /> },
    { name: "Home Services", icon: <Wrench size={24} /> },
    { name: "Gyms", icon: <Dumbbell size={24} /> }
  ];

  return (
    <section id="industries" className="industries-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">Industries We Serve</h2>
        </div>

        <div className="industries-grid">
          {industries.map((industry, index) => (
            <motion.div 
              key={index}
              className="industry-card glass-panel"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ y: -5, borderColor: "rgba(0, 210, 255, 0.5)" }}
            >
              <div className="industry-icon">{industry.icon}</div>
              <span className="industry-name">{industry.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
