import { motion } from 'framer-motion';
import { ArrowRight, Zap, Cpu } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="hero-section" id="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Zap size={14} className="badge-icon" />
            <span>Smarter Calls. Faster Growth.</span>
          </motion.div>

          <motion.h1 
            className="hero-title"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={itemVariants} className="title-line">Automate Calls.</motion.span>
            <motion.span variants={itemVariants} className="title-line text-gradient">Book More Clients.</motion.span>
            <motion.span variants={itemVariants} className="title-line">Save Time.</motion.span>
          </motion.h1>

          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <b>AI Voice Agents & Workflow Automation For Modern Businesses.</b><br/><br/>
            We build AI voice agents and smart workflows that answer calls, book appointments, and automate your business operations 24/7.
          </motion.p>

          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <button className="btn-large neon-border glass-panel">
              <span className="btn-inner">
                Book Free Demo <ArrowRight size={18} />
              </span>
            </button>
            <button className="btn-text">
              View Architecture
            </button>
          </motion.div>
        </div>

        <div className="hero-visual">
          <div className="visual-core">
            <motion.div 
              className="orb core-orb"
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 40px rgba(0, 210, 255, 0.4)", 
                  "0 0 80px rgba(58, 130, 246, 0.6)", 
                  "0 0 40px rgba(0, 210, 255, 0.4)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Cpu size={48} color="#fff" />
            </motion.div>
            
            {/* Orbiting elements */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="orbit-ring"
                animate={{ rotate: 360 }}
                transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear" }}
                style={{ 
                  width: `${250 + i * 100}px`, 
                  height: `${250 + i * 100}px`,
                  border: `1px solid rgba(255, 255, 255, ${0.1 - i * 0.02})`
                }}
              >
                <div className="orbit-node" style={{ backgroundColor: i % 2 ? '#00d2ff' : '#3a82f6' }}></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
