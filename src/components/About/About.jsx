import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, Zap, Globe } from 'lucide-react';
import styles from './About.module.css';

const quickFacts = [
  { icon: <MapPin size={20} />, value: 'Kerala, India' },
  { icon: <GraduationCap size={20} />, value: 'BCA Graduate' },
  { icon: <Briefcase size={20} />, value: 'Software Developer' },
  { icon: <Zap size={20} />, value: 'AI Assisted Development' },
  { icon: <Globe size={20} />, value: 'Immediate Joiner' },
];

const About = () => {
  return (
    <section id="about" className="section-container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label">About Me</span>
        <h2 className="section-title">Who I Am</h2>
        <p className="section-subtitle">
          A passionate developer focused on building impactful software solutions.
        </p>
      </motion.div>

      <div className={styles.aboutContent}>
        <motion.div
          className={styles.textContent}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h3 className={styles.sectionSubheading}>Professional Summary</h3>
          <p>
            I'm Malavika, a BCA graduate from Kerala who loves building real-world applications. I've built two full-stack systems from scratch and completed an ERP training at Oxive Solutions. I'm currently exploring cloud computing and AI-assisted development.
          </p>

          <h3 className={styles.sectionSubheading} style={{ marginTop: '2rem' }}>Currently Learning</h3>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
            <li>AWS Cloud (Coursera)</li>
            <li>React Native (exploring)</li>
          </ul>
        </motion.div>

        <motion.div
          className={styles.factsGrid}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {quickFacts.map((fact, index) => (
            <motion.div
              key={index}
              className={styles.factCard}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className={styles.factIconEmoji}>{fact.icon}</div>
              <div className={styles.factValue}>{fact.value}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
